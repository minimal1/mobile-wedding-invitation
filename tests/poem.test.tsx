/**
 * 인사말 위 시 자리: 비어 있으면 숨고, '' 로 연이 나뉘고, 시인·제목이 함께 나온다
 * (실제 시 구절은 설정 파일에만 넣고, 여기서는 임시 문구로 시험합니다)
 */
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PoemBlock, splitStanzas } from '@/pages/invitation/ui/Greeting';

afterEach(cleanup);

describe('시 자리', () => {
  it("'' 를 연 구분으로 본다", () => {
    expect(splitStanzas(['', '가', '나', '', '', '다', ''])).toEqual([['가', '나'], ['다']]);
  });

  it('구절이 없으면 아무것도 그리지 않는다', () => {
    const { container } = render(<PoemBlock poem={{ title: '제목', author: '시인', lines: [] }} />);
    expect(container.innerHTML).toBe('');
  });

  it('연마다 문단이 되고 시인과 제목이 붙는다', () => {
    const { container } = render(
      <PoemBlock poem={{ title: '제목', author: '시인', lines: ['첫째 줄', '둘째 줄', '', '셋째 줄'] }} />,
    );
    expect(container.querySelectorAll('blockquote p').length).toBe(2);
    expect(screen.getByText('시인, 「제목」 중에서')).toBeTruthy();
  });

  it('시인 이름이 비어 있으면 출처 줄을 숨긴다', () => {
    const { container } = render(<PoemBlock poem={{ title: '', author: '', lines: ['한 줄'] }} />);
    expect(container.querySelector('figcaption')).toBeNull();
    expect(screen.getByText('한 줄')).toBeTruthy();
  });
});
