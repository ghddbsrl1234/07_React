import React, { useEffect, useState } from "react";
import { axiosApi } from "../api/axiosAPI";

export default function Restore() {
  const [withdrawnMembers, setWithdrawnMembers] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 탈퇴한 회원 목록 조회용 함수
  const getWithdrawnMemberList = async () => {
    try {
      const resp = await axiosApi.get("/admin/withdrawnMemberList");
      if (resp.status === 200) {
        setWithdrawnMembers(resp.data);
      }
    } catch (error) {
      console.error("탈퇴 회원 목록 조회 중 에러 발생 :", error);
    } finally {
      setIsLoading(false); // 성공하든 실패하든 로딩 종료
    }
  };

  // 탈퇴한 회원 복구 요청 함수
  const restoreMember = async (member) => {
    if (window.confirm(`${member.memberNickname}님을 탈퇴 복구 시키시겠습니까?`)) {
      try {
        // 백엔드 컨트롤러가 @RequestBody Member를 받으므로 객체 형태로 전달
        const resp = await axiosApi.put("/admin/restoreMember", { memberNo: member.memberNo });
        if (resp.status === 200) {
          alert("복구 되었습니다!");
          getWithdrawnMemberList(); // 목록 갱신
        }
      } catch (error) {
        console.error("회원 탈퇴 복구 중 에러 발생!", error);
        alert("복구 처리 중 에러가 발생했습니다.");
      }
    }
  };

  // 마운트 시 데이터 로드
  useEffect(() => {
    getWithdrawnMemberList();
  }, []);

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <div className="menu-box">
      <section className="section-border">
        <h2>탈퇴 회원 복구</h2>
        <h3>탈퇴한 회원 목록</h3>
        
        {/* withdrawnMembers가 존재하고 길이가 0보다 클 때만 렌더링 */}
        {!withdrawnMembers || withdrawnMembers.length === 0 ? (
          <p>탈퇴한 회원이 없습니다</p>
        ) : (
          withdrawnMembers.map((member, index) => (
            /* key값과 데이터 접근 변수(member) 확인 */
            <ul className="ul-board" key={member.memberNo || index}>
              <li>회원 번호 : {member.memberNo}</li>
              <li>회원 이메일 : {member.memberEmail}</li>
              <li>회원 닉네임 : {member.memberNickname}</li>
              <li>
                <button
                  className="restoreBtn"
                  onClick={() => restoreMember(member)}
                >
                  복구
                </button>
              </li>
            </ul>
          ))
        )}
      </section>

      <section className="section-border">
        <h2>삭제 게시글 복구</h2>
        <h3>삭제된 게시글 목록</h3>
      </section>
    </div>
  );
}