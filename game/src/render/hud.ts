import type { ActionKind, InputFrame, ThrowDenyReason } from "../sim/game";

const ACTION_LABEL: Record<ActionKind, string> = { deliver: "Giao hàng", pick: "Hái quả" };
const DENY_TEXT: Record<ThrowDenyReason, string> = { no_fruit: "Hết cà chua", no_target: "Chưa có mục tiêu", too_far: "Quá xa" };

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, parent: HTMLElement, text = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  parent.appendChild(node);
  return node;
}

/** Touch and keyboard input plus the on-screen HUD. All text is Vietnamese (GDD 16.3). */
export class Hud {
  private readonly root: HTMLElement;
  private readonly hearts: HTMLElement;
  private readonly order: HTMLElement;
  private readonly toast: HTMLElement;
  private readonly fruitButton: HTMLButtonElement;
  private readonly fruitCount: HTMLElement;
  private readonly actionButton: HTMLButtonElement;
  private readonly flipButton: HTMLButtonElement;
  private readonly base: HTMLElement;
  private readonly knob: HTMLElement;
  private readonly result: HTMLElement;
  private readonly stats: HTMLElement;
  private readonly progress: HTMLElement;
  private readonly keys = new Set<string>();
  private touchStick = { x: 0, y: 0 };
  private stickPointer: number | null = null;
  private stickOrigin = { x: 0, y: 0 };
  private lookPointer: number | null = null;
  private lookLastX = 0;
  private lookPixels = 0;
  private throwLatch = false;
  private actionLatch = false;
  private flipHeld = false;
  private toastLeft = 0;
  private heartsShown = "";
  private progressShown = -1;
  onRestart: () => void = () => {};

  constructor(
    parent: HTMLElement,
    private readonly stickRadius: number,
    private readonly look: { degPerPixel: number; keyDegPerSecond: number },
  ) {
    this.root = el("div", "hud", parent);
    this.hearts = el("div", "hearts", this.root);
    this.order = el("div", "order", this.root);
    this.stats = el("div", "stats", this.root);
    this.toast = el("div", "toast", this.root);
    this.progress = el("div", "progress", this.root);
    el("div", "progress-fill", this.progress);
    this.base = el("div", "stick-base", this.root);
    this.base.style.width = this.base.style.height = `${stickRadius * 2}px`;
    this.base.style.margin = `${-stickRadius}px 0 0 ${-stickRadius}px`;
    this.knob = el("div", "stick-knob", this.base);

    const cluster = el("div", "cluster", this.root);
    this.flipButton = el("button", "btn flip", cluster, "180°");
    this.actionButton = el("button", "btn action", cluster);
    this.fruitButton = el("button", "btn fruit", cluster);
    el("span", "tomato", this.fruitButton);
    this.fruitCount = el("span", "count", this.fruitButton, "3");

    this.result = el("div", "result", this.root);

    this.bindButton(this.fruitButton, () => (this.throwLatch = true));
    this.bindButton(this.actionButton, () => (this.actionLatch = true));
    this.flipButton.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.flipHeld = true;
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) {
      this.flipButton.addEventListener(type, () => (this.flipHeld = false));
    }

    parent.addEventListener("pointerdown", (e) => this.stickDown(e));
    window.addEventListener("pointermove", (e) => this.stickMove(e));
    window.addEventListener("pointerup", (e) => this.stickUp(e));
    window.addEventListener("pointercancel", (e) => this.stickUp(e));
    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === "KeyE" || e.code === "KeyJ") this.throwLatch = true;
      if (e.code === "KeyQ" || e.code === "KeyK" || e.code === "Enter") this.actionLatch = true;
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));
    // The OS can take a touch away with no pointercancel, which would leave the courier running.
    const release = (): void => {
      this.keys.clear();
      this.stickPointer = null;
      this.lookPointer = null;
      this.lookPixels = 0;
      this.touchStick = { x: 0, y: 0 };
      this.flipHeld = false;
      this.base.classList.remove("on");
    };
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) release();
    });
    parent.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  private bindButton(button: HTMLButtonElement, fire: () => void): void {
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      fire();
      button.classList.add("down");
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) {
      button.addEventListener(type, () => button.classList.remove("down"));
    }
  }

  private stickDown(e: PointerEvent): void {
    if ((e.target as HTMLElement).closest("button, .result")) return;
    if (e.clientX > window.innerWidth * 0.5) {
      if (this.lookPointer === null) {
        this.lookPointer = e.pointerId;
        this.lookLastX = e.clientX;
      }
      return;
    }
    if (this.stickPointer !== null) return;
    this.stickPointer = e.pointerId;
    this.stickOrigin = { x: e.clientX, y: e.clientY };
    this.base.style.left = `${e.clientX}px`;
    this.base.style.top = `${e.clientY}px`;
    this.base.classList.add("on");
    this.knob.style.transform = "translate(-50%, -50%)";
  }

  private stickMove(e: PointerEvent): void {
    if (e.pointerId === this.lookPointer) {
      this.lookPixels += e.clientX - this.lookLastX;
      this.lookLastX = e.clientX;
      return;
    }
    if (e.pointerId !== this.stickPointer) return;
    let x = (e.clientX - this.stickOrigin.x) / this.stickRadius;
    let y = (e.clientY - this.stickOrigin.y) / this.stickRadius;
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    this.touchStick = { x, y };
    this.knob.style.transform = `translate(calc(-50% + ${x * this.stickRadius}px), calc(-50% + ${y * this.stickRadius}px))`;
  }

  private stickUp(e: PointerEvent): void {
    if (e.pointerId === this.lookPointer) this.lookPointer = null;
    if (e.pointerId !== this.stickPointer) return;
    this.stickPointer = null;
    this.touchStick = { x: 0, y: 0 };
    this.base.classList.remove("on");
  }

  /** Reads one input frame. Button presses stay latched until a sim tick takes them. */
  read(consume: boolean, dt = 0): InputFrame {
    const k = this.keys;
    const keyTurn = (k.has("KeyZ") || k.has("Comma") ? 1 : 0) - (k.has("KeyC") || k.has("Period") ? 1 : 0);
    // Dragging the view to the right brings the scene on the left into view, like turning a globe.
    const lookYaw = ((this.lookPixels * this.look.degPerPixel + keyTurn * this.look.keyDegPerSecond * dt) * Math.PI) / 180;
    if (consume) this.lookPixels = 0;
    let x = (k.has("KeyD") || k.has("ArrowRight") ? 1 : 0) - (k.has("KeyA") || k.has("ArrowLeft") ? 1 : 0);
    let y = (k.has("KeyS") || k.has("ArrowDown") ? 1 : 0) - (k.has("KeyW") || k.has("ArrowUp") ? 1 : 0);
    if (x !== 0 && y !== 0) {
      x *= Math.SQRT1_2;
      y *= Math.SQRT1_2;
    }
    const stick = x !== 0 || y !== 0 ? { x, y } : this.touchStick;
    const frame: InputFrame = {
      stick,
      throwPressed: this.throwLatch,
      actionPressed: this.actionLatch,
      flipHeld: this.flipHeld || k.has("KeyF"),
      lookYaw,
    };
    if (consume) this.throwLatch = this.actionLatch = false;
    return frame;
  }

  setHearts(hearts: number, max: number): void {
    const key = `${hearts}/${max}`;
    if (key === this.heartsShown) return;
    this.heartsShown = key;
    this.hearts.replaceChildren();
    for (let i = 0; i < max; i++) {
      const fill = Math.max(0, Math.min(1, hearts - i));
      el("span", `heart ${fill >= 1 ? "full" : fill > 0 ? "half" : "empty"}`, this.hearts);
    }
    this.root.classList.toggle("low", hearts <= 0.5);
  }

  setOrder(text: string): void {
    if (this.order.textContent !== text) this.order.textContent = text;
  }

  setStats(text: string): void {
    this.stats.textContent = text;
  }

  setFruit(count: number, hasTarget: boolean): void {
    const text = String(count);
    if (this.fruitCount.textContent !== text) this.fruitCount.textContent = text;
    this.fruitButton.classList.toggle("lit", hasTarget && count > 0);
    this.fruitButton.classList.toggle("empty", count <= 0);
  }

  setAction(kind: ActionKind | null, progress: number): void {
    this.actionButton.classList.toggle("on", kind !== null);
    if (kind && this.actionButton.textContent !== ACTION_LABEL[kind]) this.actionButton.textContent = ACTION_LABEL[kind];
    const shown = Math.round(Math.min(progress, 1) * 100);
    if (shown === this.progressShown) return;
    this.progressShown = shown;
    this.progress.classList.toggle("on", shown > 0);
    (this.progress.firstElementChild as HTMLElement).style.width = `${shown}%`;
  }

  deny(reason: ThrowDenyReason): void {
    this.say(DENY_TEXT[reason]);
    this.fruitButton.classList.remove("shake");
    void this.fruitButton.offsetWidth;
    this.fruitButton.classList.add("shake");
  }

  say(text: string, seconds = 1.6): void {
    this.toast.textContent = text;
    this.toast.classList.add("on");
    this.toastLeft = seconds;
  }

  showResult(gold: number, xp: number): void {
    this.result.replaceChildren();
    el("h2", "", this.result, "Giao hàng thành công!");
    el("p", "", this.result, "Người làm vườn đã nhận kiện hàng.");
    el("p", "reward", this.result, `+${gold} vàng   +${xp} XP`);
    el("p", "", this.result, "Mở khóa: Lướt (có ở bản sau). Lối tắt cổng sân đã mở.");
    const again = el("button", "btn again", this.result, "Chơi lại");
    again.addEventListener("click", () => this.onRestart());
    const stay = el("button", "btn stay", this.result, "Dạo tiếp");
    stay.addEventListener("click", () => this.result.classList.remove("on"));
    this.result.classList.add("on");
  }

  update(dt: number): void {
    if (this.toastLeft > 0) {
      this.toastLeft -= dt;
      if (this.toastLeft <= 0) this.toast.classList.remove("on");
    }
  }
}
