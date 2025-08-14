// FP style transformations that are massive overkill
import * as R from 'ramda';

export const pipeline = <T>(...fns: Array<(i:T)=>T>) => (input:T) => fns.reduce((acc,f)=>f(acc), input);

export const shout = (s:string) => s.toUpperCase();
export const addEmoji = (s:string) => s + ' 👋🌍';
export const surround = (s:string) => `« ${s} »`;
export const reverseTwice = (s:string) => R.reverse(R.reverse(s.split(''))).join('');
