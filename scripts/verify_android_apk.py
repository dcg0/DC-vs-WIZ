#!/usr/bin/env python3
"""Verify the Android-only game patch and key media in a built APK."""

import hashlib
import sys
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
OLD_HANDLER = """      else if (a === 'continue') {
        if (Game.mode === 'arcade') {
          if (Game.arcadeComplete) { Game.world = null; Game.arcadeComplete = false; setScreen('menu'); }
          else Game.advanceArcade();
        } else if (Game.mode === 'versus' || Game.mode === 'practice') Game.beginFight();
        else setScreen('menu');
      }"""
NEW_HANDLER = """      else if (a === 'continue') {
        if (Game.mode === 'arcade') {
          if (Game.arcadeComplete) { Game.world = null; Game.arcadeComplete = false; setScreen('menu'); }
          else if (Game.world && Game.world.winner === 1) Game.advanceArcade();
          // GAME OVER incluye derrota o empate; conserva personaje, victorias y etapa.
          else if (Game.world && Game.world.over && (Game.world.winner === 0 || Game.world.winner === 2)) Game.beginFight();
        } else if (Game.mode === 'versus' || Game.mode === 'practice') Game.beginFight();
        else setScreen('menu');
      }"""
OLD_MESSAGE = "'VUELVE AL MENÚ PARA REINTENTAR'"
NEW_MESSAGE = "'PULSA JUGAR OTRA VEZ PARA REINTENTAR'"


def verify(apk_path: Path) -> None:
    original = (ROOT / 'game/game.html').read_text(encoding='utf-8')
    with ZipFile(apk_path) as apk:
        packaged = apk.read('assets/game.html').decode('utf-8')
        for local in ('assets/rola2.m4a', 'assets/audio/rola2.m4a'):
            expected_hash = hashlib.sha256((ROOT / 'game' / local).read_bytes()).digest()
            actual_hash = hashlib.sha256(apk.read('assets/' + local)).digest()
            if actual_hash != expected_hash:
                raise ValueError(f'Android media differs from the original: {local}')

    # Reverse exactly the two deliberate changes and require byte-identical HTML.
    for before, after in ((NEW_HANDLER, OLD_HANDLER), (NEW_MESSAGE, OLD_MESSAGE)):
        if packaged.count(before) != 1:
            raise ValueError('Android game patch is missing or has changed unexpectedly')
        packaged = packaged.replace(before, after)
    if packaged != original:
        raise ValueError('Packaged game differs from the web source beyond the Android patch')
    print('Android APK contains the verified game adjustment and matching music assets.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python3 scripts/verify_android_apk.py path/to/app.apk')
    verify(Path(sys.argv[1]))
