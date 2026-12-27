// The light over the sea, by the hour. Between the hours listed it is mixed.
import { Color, Vector3 } from 'three';

// hour, sun height, sun turn, sun colour, strength, sky fill, ground fill, fill strength, shallow sea, deep sea, distance, night
const HOURS = [
  [0, 46, -50, '#9db8e8', 0.95, '#4d6a9c', '#1d2a3a', 0.62, '#2c6f7c', '#0c2c44', '#0f2338', 1],
  [5, 38, -30, '#9fb4e0', 0.85, '#5a719c', '#232d3c', 0.66, '#2f7280', '#0f3249', '#1b3048', 1],
  [6.6, 13, 62, '#ffb48a', 2.3, '#a5b4cf', '#5a5560', 0.95, '#5fa9a4', '#24596d', '#d9b7a8', 0.42],
  [8.5, 36, 48, '#ffe4c4', 2.6, '#cfe2f0', '#747a6c', .8, '#5fb3a3', '#0f5263', '#c5dcdf', 0],
  [13, 56, 34, '#fff3df', 2.75, '#d5e8f3', '#7c8170', .84, '#62b8a6', '#0e5566', '#c2dde0', 0],
  [16.5, 32, -52, '#ffe0b0', 3.1, '#cfdfe9', '#7c7763', .86, '#5fae9c', '#104e60', '#d5dcd2', 0],
  [18.6, 13, -66, '#ffa264', 2.7, '#b9aebf', '#6a5a58', 0.95, '#6fae9f', '#28586f', '#e5b592', 0.4],
  [20, 12, -76, '#c98a9c', 0.95, '#7684ad', '#3c3d4c', 0.85, '#457f8c', '#1a3f5a', '#7c7391', 0.85],
  [21.5, 42, -55, '#a3bae8', 0.95, '#52699a', '#202b3b', 0.64, '#2f7480', '#0d2f48', '#15273d', 1],
  [24, 46, -50, '#9db8e8', 0.95, '#4d6a9c', '#1d2a3a', 0.62, '#2c6f7c', '#0c2c44', '#0f2338', 1],
];
export const LIGHTS = { day: 10.5, dusk: 19.2, night: 22.5 };
const [a, b] = [new Color(), new Color()];

export function skyAt(hour) {
  const i = Math.max(1, HOURS.findIndex((h) => h[0] >= hour));
  const [x, y] = [HOURS[i - 1], HOURS[i]];
  const k = (hour - x[0]) / (y[0] - x[0]);
  const num = (n) => x[n] + (y[n] - x[n]) * k;
  const mix = (n) => a.set(x[n]).lerp(b.set(y[n]), k).clone();
  const [up, turn] = [(num(1) * Math.PI) / 180, (num(2) * Math.PI) / 180];
  return { sun: new Vector3(Math.sin(turn) * Math.cos(up), Math.sin(up), -Math.cos(turn) * Math.cos(up) * 0.75), color: mix(3), strength: num(4), above: mix(5), below: mix(6), fill: num(7), shallow: mix(8), deep: mix(9), distance: mix(10), night: num(11) };
}
