import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { photos } from './photos';

it('opens each photograph on the memorial and keeps navigation on the page', () => {
  const page = document.createElement('div');
  ReactDOM.render(<App />, page);
  const openers = page.querySelectorAll('button[aria-haspopup="dialog"]');
  expect(openers.length).toBe(photos.length);
  photos.forEach(photo => {
    const image = page.querySelector('img[src="' + photo.src + '"]');
    expect(image.alt).toBe(photo.alt);
    expect(page.querySelector('button[aria-label="Enlarge photo — ' + photo.title + '"]')).toBeTruthy();
  });
  expect(page.querySelector('a:not([href^="#"])')).toBeNull();
  ReactDOM.unmountComponentAtNode(page);
});

it('can light and put out the candle', () => {
  const page = document.createElement('div');
  document.body.appendChild(page);
  ReactDOM.render(<App />, page);
  const candle = page.querySelector('button[aria-pressed]');
  const initial = candle.getAttribute('aria-pressed');
  candle.click();
  expect(candle.getAttribute('aria-pressed')).not.toBe(initial);
  candle.click();
  expect(candle.getAttribute('aria-pressed')).toBe(initial);
  ReactDOM.unmountComponentAtNode(page);
  document.body.removeChild(page);
});
