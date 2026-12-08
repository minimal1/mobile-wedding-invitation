/**
 * 배포 전 '하얀 화면' 방지 스모크 테스트
 * (mobile-wedding-card-skill 의 test_render_jsdom.js 를 React 버전으로)
 */
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { fullName, weddingConfig } from '@/entities/wedding';

async function renderAt(hash: string) {
  window.location.hash = hash;
  await act(async () => {
    render(<App />);
  });
}

afterEach(cleanup);

const { groom, bride, venue } = weddingConfig;

describe('모든 페이지가 빈 화면 없이 그려진다', () => {
  it('친구용: 참고 레포의 섹션 구성', async () => {
    await renderAt('#/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(fullName(groom));
    for (const title of ['소중한 분들을 초대합니다', '우리의 소중한 순간', '오시는 길', '마음 전하실 곳', '청첩장 공유하기']) {
      expect(screen.getByRole('heading', { name: title })).toBeTruthy();
    }
    expect(screen.getByRole('grid', { name: /달력/ })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /크게 보기/ }).length).toBeGreaterThan(0);
    expect(screen.getByText('신랑측 계좌번호')).toBeTruthy();
  });

  it('어르신용: 핵심 정보 4가지 (일자, 장소, 이름, 오시는 길)', async () => {
    await renderAt('#/elder');
    expect(screen.getByRole('heading', { name: '날짜와 시간' })).toBeTruthy();
    expect(screen.getByText(venue.address)).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(fullName(bride));
    expect(screen.getByRole('heading', { name: '오시는 길' })).toBeTruthy();
  });
});
