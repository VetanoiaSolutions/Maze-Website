import type { SVGProps } from 'react'
import { MARK, WORD } from './logoPaths'

/**
 * Maze logo, traced 1:1 from the client's vector PDF.
 * Colors via currentColor, so it can sit white-on-orange or orange-on-white like the packaging.
 *  - variant="stacked": mark above wordmark (as in the PDF)
 *  - variant="inline": mark beside wordmark (header use)
 *  - variant="mark": symbol only
 */
type Props = Omit<SVGProps<SVGSVGElement>, 'viewBox'> & {
  variant?: 'stacked' | 'inline' | 'mark'
  title?: string
}

// Source coordinates inside the 85×48 artboard
const MARK_BOX = { x: 30.6, y: 4.4, w: 23.8, h: 24.2 }
const WORD_BOX = { x: 13.9, y: 31.2, w: 57.2, h: 12.3 }

const paths = (arr: typeof MARK) => arr.map(([rule, d], i) => <path key={i} fillRule={rule} d={d} />)

export default function Logo({ variant = 'inline', className, title = 'Maze', ...rest }: Props) {
  const hidden = rest['aria-hidden']
  const a11y = hidden ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': title }
  if (variant === 'stacked') {
    return (
      <svg viewBox={`${WORD_BOX.x} ${MARK_BOX.y} ${WORD_BOX.w} ${WORD_BOX.y + WORD_BOX.h - MARK_BOX.y}`} className={className} fill="currentColor" {...a11y}>
        {paths(MARK)}
        {paths(WORD)}
      </svg>
    )
  }
  if (variant === 'mark') {
    return (
      <svg viewBox={`${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`} className={className} fill="currentColor" {...a11y}>
        {paths(MARK)}
      </svg>
    )
  }
  // inline: place mark at left, wordmark scaled to mark height beside it
  const scale = MARK_BOX.h / WORD_BOX.h * 0.5
  const gap = 4
  const wordW = WORD_BOX.w * scale
  const totalW = MARK_BOX.w + gap + wordW
  const wordY = (MARK_BOX.h - WORD_BOX.h * scale) / 2
  return (
    <svg viewBox={`0 0 ${totalW} ${MARK_BOX.h}`} className={className} fill="currentColor" {...a11y} style={{ direction: 'ltr' }}>
      <g transform={`translate(${-MARK_BOX.x} ${-MARK_BOX.y})`}>{paths(MARK)}</g>
      <g transform={`translate(${MARK_BOX.w + gap} ${wordY}) scale(${scale}) translate(${-WORD_BOX.x} ${-WORD_BOX.y})`}>{paths(WORD)}</g>
    </svg>
  )
}
