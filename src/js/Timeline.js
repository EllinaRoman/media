export default class Timeline {
  constructor() {
    this.posts = [];
    this.page = document.querySelector('.page');
    this.input = document.querySelector('#text');
    this.camera = document.querySelector('.camera');
    this.microphone = document.querySelector('.microphone');
    this.modal = document.querySelector('.error-modal');
    this.form();
  }

  init() {
    this.input.addEventListener('keydown', async (e) => {
      if (e.code === 'Enter') {
        try {
          const rect = await this.getLocation();
          this.createPost('text', rect);
        } catch (error) {
          this.modal.classList.remove('hidden');
          document.body.classList.add('modal-open');
        }
      }
    });
    this.camera.addEventListener('click', () => {
      console.log('camera');
    });
    this.microphone.addEventListener('click', () => {
      console.log('mic');
    });
  }

  parse(str) {
    const trimmed = str.trim();

    const hasOpening = trimmed.startsWith('[');
    const hasClosing = trimmed.endsWith(']');

    if ((hasOpening && !hasClosing) || (!hasOpening && hasClosing)) {
      throw new Error('Invalid format');
    }

    const rect = str
      .replace(/[\[\]]/g, '')
      .trim()
      .split(',');
    if (rect.length === 2 && !isNaN(rect[0]) && !isNaN(rect[1])) {
      return [rect[0], rect[1]];
    }
    throw new Error('Invalid format');
  }

  form() {
    const form = document.querySelector('form');
    const cancel = document.querySelector('#cancel');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const modalInput = document.querySelector('#modal-input').value;
      try {
        const rect = this.parse(modalInput);
        this.createPost('text', rect);
        this.modal.classList.add('hidden');
        document.body.classList.remove('modal-open');
      } catch (error) {
        console.log(error);
      }
    });
    cancel.addEventListener('click', () => {
      this.modal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    });
  }

  getLocation() {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          reject(error);
        },
      );
    });
  }

  createPost(type, rect) {
    function createElement(tag, className) {
      const el = document.createElement(tag);
      if (className) el.className = className;
      return el;
    }

    function okr(method) {
      return method >= 10 ? method : '0' + method;
    }

    const post = createElement('div', 'post');
    const time = createElement('p', 'time-post');
    const recto = createElement('p', 'rect-post');
    recto.textContent = `[${rect[0]}, ${rect[1]}]`;
    const now = new Date();
    const date = `${okr(now.getDate())}.${okr(now.getMonth() + 1)}.${now.getFullYear().toString().slice(-2)} ${okr(
      now.getHours(),
    )}:${okr(now.getMinutes())}`;
    time.textContent = date;
    let content;

    if (type === 'text') {
      content = createElement('div', 'post-content text-content');
      const titlePost = createElement('h1', 'title-post');
      titlePost.textContent = this.input.value;

      content.append(titlePost);
    } else if (type === 'audio') {
      content = createElement('div', 'post-content audio-content');
      const audio = createElement('audio', 'audio');
      audio.src = '??';

      const button = createElement('button', 'controller audio-controller');
      const input = createElement('input', 'progress-bar');
      input.type = 'range';
      content.append(audio, button, input);
    } else if (type === 'video') {
      content = createElement('div', 'post-content video-content');
      const video = createElement('video', 'video');
      video.src = '??';
      const videoContainer = createElement('div', 'video-container');

      const button = createElement('button', 'controller video-controller');
      const input = createElement('input', 'progress-bar');
      input.type = 'range';

      videoContainer.append(video, button);
      content.append(videoContainer, input);
    }

    post.append(content, time, recto);
    this.page.append(post);
    this.input.value = '';
  }
}
