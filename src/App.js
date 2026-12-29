import React, { Component } from 'react';
import './App.css';
import Header from './containers/header/header';
import Body from './containers/body/body';
import { photos } from './photos';
import { Arrow } from './illustrations';

class App extends Component {
  state = { index: null };

  open = photo => {
    this.setState({ index: photos.indexOf(photo) }, () => this.dialog.showModal());
  };

  step = delta => {
    this.setState(({ index }) => ({ index: (index + delta + photos.length) % photos.length }));
  };

  keyDown = event => {
    if (event.key === 'ArrowLeft') this.step(-1);
    if (event.key === 'ArrowRight') this.step(1);
  };

  swipe = event => {
    if (!this.start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - this.start.clientX;
    const dy = event.changedTouches[0].clientY - this.start.clientY;
    this.start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) this.step(dx < 0 ? 1 : -1);
  };

  render() {
    const { index } = this.state;
    const current = photos[index];
    return (
      <div>
        <Header onOpen={this.open} />
        <Body onOpen={this.open} />
        <dialog className="viewer" ref={el => { this.dialog = el; }} aria-label="Nora’s photographs"
          onKeyDown={this.keyDown} onClose={() => this.setState({ index: null })}
          onClick={event => { if (event.target === event.currentTarget) this.dialog.close(); }}>
          <button type="button" className="close" aria-label="Close photograph" onClick={() => this.dialog.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" strokeWidth="1.6"><path d="M5 5l14 14M19 5 5 19"/></svg>
          </button>
          <button type="button" className="prev" aria-label="Previous photograph" onClick={() => this.step(-1)}><Arrow /></button>
          {current && (
            <figure aria-live="polite" aria-atomic="true"
              onTouchStart={event => { this.start = event.touches.length === 1 ? event.touches[0] : null; }}
              onTouchEnd={this.swipe}>
              <img src={current.src} alt={current.alt} />
              <figcaption>
                <span>{current.title}</span>
                {current.date && current.date + ' · '}{index + 1} / {photos.length}
              </figcaption>
            </figure>
          )}
          <button type="button" className="next" aria-label="Next photograph" onClick={() => this.step(1)}><Arrow /></button>
        </dialog>
      </div>
    );
  }
}

export default App;
