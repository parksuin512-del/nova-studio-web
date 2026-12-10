import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 노바스튜디오",
  description: "노바스튜디오 홈페이지 문의 접수 시 개인정보 처리 기준입니다.",
};

// 초안: [확인 필요] 항목은 노바에게 실제 정보를 받아 오픈 전에 확정합니다.
const TBD = <mark className="tbd">[확인 필요]</mark>;

export default function PrivacyPage() {
  return (
    <>
      <a className="skip" href="#main">
        본문으로 바로가기
      </a>
      <Nav />
      <main id="main" className="page">
        <article className="sec page-sec legal-doc">
          <div className="wrap">
            <p className="idx">
              <b>/Policy</b>Privacy
            </p>
            <h1 className="page-title">개인정보처리방침</h1>
            <p className="lead">
              {site.name}(이하 &lsquo;스튜디오&rsquo;)는 홈페이지 문의 접수에 필요한 최소한의 개인정보만 수집하며,
              「개인정보 보호법」에 따라 아래와 같이 처리합니다.
            </p>

            <h2>1. 수집 항목과 목적</h2>
            <table>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">항목</th>
                  <th scope="col">목적</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>필수</td>
                  <td>이름 또는 담당자명, 연락처</td>
                  <td>문의 확인, 상담 연락</td>
                </tr>
                <tr>
                  <td>선택</td>
                  <td>회사·채널명, 이메일, 필요한 서비스, 희망 제작 수량, 예상 예산, 문의 내용</td>
                  <td>상담 내용 파악, 견적 안내</td>
                </tr>
                <tr>
                  <td>자동 수집</td>
                  <td>접수 일시, 스팸 방지 확인 결과</td>
                  <td>중복·스팸 접수 방지</td>
                </tr>
              </tbody>
            </table>

            <h2>2. 보유 기간</h2>
            <p>
              상담이 끝난 날로부터 {TBD} 보관한 뒤 지체 없이 파기합니다. 계약으로 이어진 경우에는 관련 법령이 정한
              기간 동안 보관합니다.
            </p>

            <h2>3. 제3자 제공</h2>
            <p>수집한 개인정보를 제3자에게 제공하지 않습니다. 법령에 따른 요청이 있는 경우는 예외로 합니다.</p>

            <h2>4. 처리 위탁 및 국외 이전</h2>
            <p>홈페이지 운영을 위해 아래 업체의 서비스를 이용하며, 개인정보가 해외 서버에 저장·처리될 수 있습니다.</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">업체</th>
                  <th scope="col">위탁 업무</th>
                  <th scope="col">이전 국가</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cloudflare, Inc.</td>
                  <td>홈페이지 호스팅, 문의 데이터 저장, 스팸 방지</td>
                  <td>미국 등 (Cloudflare 데이터센터)</td>
                </tr>
                <tr>
                  <td>Resend, Inc.</td>
                  <td>신규 문의 알림 메일 발송</td>
                  <td>미국</td>
                </tr>
              </tbody>
            </table>
            <p>이전 시점과 방법: 문의 접수 시 네트워크를 통해 전송. 보유 기간은 2번 항목과 같습니다.</p>

            <h2>5. 정보주체의 권리</h2>
            <p>
              문의하신 분은 언제든 본인 개인정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 아래 연락처로
              요청하시면 지체 없이 처리합니다.
            </p>

            <h2>6. 파기 방법</h2>
            <p>전자 파일은 복구할 수 없는 방법으로 삭제하고, 출력물은 분쇄하거나 소각합니다.</p>

            <h2>7. 개인정보 보호책임자</h2>
            <p>
              성명: {site.legal.owner || TBD} / 연락처: {site.legal.email || TBD}
            </p>

            <h2>8. 시행일</h2>
            <p>이 방침은 {TBD}부터 적용됩니다.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
