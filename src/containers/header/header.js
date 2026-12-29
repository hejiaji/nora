import React, { Component } from 'react';
import { cover } from '../../photos';
import { Arrow, Candle, Heart, SleepingCat, Spark } from '../../illustrations';

const candleKey = 'nora.candle';

function rememberedCandle() {
  try {
    return window.localStorage.getItem(candleKey) === 'lit';
  } catch (error) {
    return false;
  }
}

export default class Header extends Component {
  state = { lit: rememberedCandle() };

  toggleCandle = () => {
    const lit = !this.state.lit;
    this.setState({ lit });
    try {
      if (lit) window.localStorage.setItem(candleKey, 'lit');
      else window.localStorage.removeItem(candleKey);
    } catch (error) {
      // The light still works for this visit when storage is unavailable.
    }
  };

  render() {
    const { lit } = this.state;
    return (
      <header id="top" className={lit ? 'cover lit' : 'cover'}>
        <img className="window" src={cover.src} alt={cover.alt} />
        <nav aria-label="Main">
          <a className="signature" href="#top" aria-label="For Nora, back to top">
            <SleepingCat /><span>For Nora</span>
          </a>
          <a href="#story">Her story</a>
          <a href="#memories">Memories</a>
        </nav>
        <button type="button" className="view-cover" aria-haspopup="dialog"
          aria-label={'Enlarge photo — ' + cover.title} onClick={() => this.props.onOpen(cover)} />

        <div className="dedication">
          <p className="eyebrow"><Spark /> In loving memory of <Spark /></p>
          <h1>Nora</h1>
          <p className="years">2015–2018</p>
          <p className="tribute">Best cat in the world.<Heart /></p>
          <button type="button" className="light" onClick={this.toggleCandle}
            aria-pressed={lit} aria-label="Light a candle for Nora">
            <Candle />{lit ? 'Lit for Nora' : 'Light a candle'}
          </button>
          <div className="lights" aria-hidden="true">
            <Spark /><Spark /><Spark /><Spark /><Spark /><Spark />
          </div>
        </div>
        <a className="scroll" href="#story" aria-label="Read Nora’s story"><Arrow /></a>
      </header>
    );
  }
}
