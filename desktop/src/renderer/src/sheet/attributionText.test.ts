import { describe, expect, it } from 'vitest'
import { attributionText } from './attributionText'
import { basemapById } from '../utils/basemapSources'

describe('attributionText — the attribution on the printed sheet is plain text', () => {
  it('OSM: no tags, and the real © character instead of "&copy;"', () => {
    const text = attributionText(basemapById('osm')!.attribution)
    expect(text).toBe('© OpenStreetMap contributors')
  })

  it('Esri imagery: the real © and — characters, no entity text', () => {
    expect(attributionText(basemapById('esri_satellite')!.attribution)).toBe('Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics')
  })

  it('every basemap attribution prints with no tag and no HTML entity left', () => {
    for (const id of ['osm', 'esri_light_gray', 'esri_satellite', 'esri_dark_gray', 'esri_world_topo', 'geopunt_ortho', 'geopunt_hybrid']) {
      const source = basemapById(id)!
      const text = attributionText(source.attribution)
      expect(text).not.toMatch(/[<>]/)
      expect(text).not.toMatch(/&[a-z]+;|&#\d+;/i)
    }
  })

  it('collapses whitespace and trims', () => {
    expect(attributionText('  a\n  <b>b</b>\t c ')).toBe('a b c')
  })
})
