// Bộ điều khiển chạy từng bước dùng chung.
// Mỗi bước là một "ảnh chụp" đầy đủ trạng thái, nên lùi lại chỉ là vẽ bước trước đó.

class Player {
  constructor(mount, onRender) {
    this.onRender = onRender;
    this.steps = [];
    this.index = 0;
    this.timer = null;

    mount.classList.add('controls');
    mount.innerHTML = `
      <button data-a="reset">Về đầu</button>
      <button data-a="prev">← Lùi</button>
      <button data-a="next" class="primary">Tiến →</button>
      <button data-a="run">Chạy tự động</button>
      <label>Tốc độ <input type="range" min="1" max="10" value="5"></label>
      <span class="step-count"></span>`;
    this.btn = Object.fromEntries([...mount.querySelectorAll('button')].map(b => [b.dataset.a, b]));
    this.speed = mount.querySelector('input');
    this.count = mount.querySelector('.step-count');

    this.btn.reset.onclick = () => { this.pause(); this.go(0); };
    this.btn.prev.onclick = () => { this.pause(); this.go(this.index - 1); };
    this.btn.next.onclick = () => { this.pause(); this.go(this.index + 1); };
    this.btn.run.onclick = () => (this.timer ? this.pause() : this.run());

    // Phím ← → để lùi/tiến, trừ khi đang thao tác trong ô nhập
    document.addEventListener('keydown', ev => {
      if (ev.target.closest('input, select, textarea')) return;
      if (ev.key === 'ArrowLeft') this.btn.prev.click();
      if (ev.key === 'ArrowRight') this.btn.next.click();
    });
  }

  load(steps) {
    this.pause();
    this.steps = steps;
    this.go(0);
  }

  go(i) {
    if (i < 0 || i >= this.steps.length) return;
    this.index = i;
    const last = i === this.steps.length - 1;
    if (last) this.pause();
    this.btn.reset.disabled = this.btn.prev.disabled = i === 0;
    this.btn.next.disabled = this.btn.run.disabled = last;
    this.count.textContent = `Bước ${i} / ${this.steps.length - 1}`;
    this.onRender(this.steps[i], last);
  }

  run() {
    this.btn.run.textContent = 'Tạm dừng';
    const tick = () => {
      this.timer = setTimeout(() => {
        this.go(this.index + 1);
        if (this.timer) tick();
      }, 2200 - 200 * this.speed.value);
    };
    tick();
  }

  pause() {
    clearTimeout(this.timer);
    this.timer = null;
    this.btn.run.textContent = 'Chạy tự động';
  }
}
