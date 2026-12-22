/** Drops the SDK's stateful children snippet so a wrapper can take a plain one. */
export type WithoutChildren<T> = { [K in keyof T as K extends "children" ? never : K]: T[K] }
