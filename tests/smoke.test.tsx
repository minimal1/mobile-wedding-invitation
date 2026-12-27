/**
 * 배포 전 '하얀 화면' 방지 스모크 테스트
 * (mobile-wedding-card-skill 의 test_render_jsdom.js 를 React 버전으로)
 */
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '@/app/App';
import { weddingConfig } from '@/entities/wedding';

async function renderAt(hash: string) {
  window.location.hash = hash;
  await act(async () => {
    render(<App />);
  });
}

afterEach(cleanup);

const { groom } = weddingConfig;

describe('모든 페이지가 빈 화면 없이 그려진다', () => {
  it('친구용: 표지 → 인사말 → 일시 → 갤러리 → 오시는 길 → 식순 → 계좌 → 공유', async () => {
    await renderAt('#/');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of ['소중한 분들을 초대합니다', '2027. 04. 24', '우리의 모습', '오시는 길', '혼례 순서', '마음 전하실 곳', '청첩장 공유하기']) {
      expect(headings.some((h) => h.includes(title))).toBe(true);
    }
    expect(screen.getAllByRole('button', { name: /크게 보기/ }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: '사진 1 크게 보기' })).toBeTruthy();
    expect(screen.getByRole('region', { name: `${weddingConfig.venue.name} 지도` })).toBeTruthy();
    expect(screen.getByText('카카오맵에서 위치 보기')).toBeTruthy();
    expect(screen.getByText('신랑 측')).toBeTruthy();
    expect(screen.getAllByText(weddingConfig.venue.name).length).toBeGreaterThan(0);
    expect(screen.getByText(weddingConfig.ceremony[2].title)).toBeTruthy();
    expect(screen.getByLabelText(/결혼식/)).toBeTruthy();
    expect(screen.getByText('네이버 지도')).toBeTruthy();
    expect(screen.queryByText('티맵')).toBeNull();
    expect(screen.queryByText('피로연')).toBeNull();
    expect(screen.getByRole('button', { name: '표지 사진 크게 보기' })).toBeTruthy();
    expect(screen.getByRole('button', { name: `${weddingConfig.venue.address} 주소 복사` })).toBeTruthy();
    expect(screen.queryByText('주소 복사하기')).toBeNull();
    expect(screen.getByRole('button', { name: '공유하기' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: '청첩장 주소 복사' })).toBeNull();
    expect(screen.getByText(weddingConfig.ceremonyNote)).toBeTruthy();
    expect(screen.getByText('예식 1시간 전부터 10~15분마다 운행해요')).toBeTruthy();
    expect(screen.queryByText('6호선 고려대역 3번 출구 앞')).toBeNull();
  });

  it('예전 큰 글씨 주소(#/elder)로 들어와도 청첩장이 보인다', async () => {
    await renderAt('#/elder');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(groom.firstName);
  });
});
