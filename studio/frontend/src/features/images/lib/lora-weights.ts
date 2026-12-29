// SPDX-License-Identifier: AGPL-3.0-only
// Copyright 2026-present the Unsloth AI Inc. team. All rights reserved. See /studio/LICENSE.AGPL-3.0

import type { LoraSpecInput } from "../api.ts";

// Keep in sync with LoraSpec in backend/models/inference.py.
export const LORA_WEIGHT_MIN = -2;
export const LORA_WEIGHT_MAX = 2;

export function clampLoraWeight(weight: number): number {
  return Math.min(LORA_WEIGHT_MAX, Math.max(LORA_WEIGHT_MIN, weight));
}

export function activeLoras(loras: readonly LoraSpecInput[]): LoraSpecInput[] {
  return loras
    .map((l) => ({ id: l.id.trim(), weight: l.weight }))
    .filter((l) => l.id && Number.isFinite(l.weight) && l.weight !== 0);
}
