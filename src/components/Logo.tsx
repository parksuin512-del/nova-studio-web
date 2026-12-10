/* eslint-disable @next/next/no-img-element */
type LogoProps = { className?: string; full?: boolean; alt?: string };

/**
 * NOVA 로고. 노바가 준 원본 PSD(1800.psd)의 벡터 스마트 오브젝트에서 추출한 SVG.
 * - nova-mark.svg: NOVA 마크 (내비, 푸터)
 * - nova-studio.svg: NOVA + NOVA STUDIO 전체형
 * V의 왼쪽 획은 화이트→블루 그라데이션, 오른쪽 획은 #0B65FE (원본 그대로)
 */
export function Logo({ className, full = false, alt = "" }: LogoProps) {
  return (
    <img
      className={className}
      src={full ? "/brand/nova-studio.svg" : "/brand/nova-mark.svg"}
      alt={alt}
      width={full ? 496 : 494}
      height={full ? 192 : 137}
      decoding="async"
    />
  );
}
