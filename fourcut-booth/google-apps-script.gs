// ============================================================
// 찰칵! 내 맘대로 네컷 — 구글 드라이브 자동 제출 스크립트 (Google Apps Script)
// ============================================================
// [사용 방법]
// 1. https://script.google.com 에서 [새 프로젝트]를 만들고 이 코드를 모두 붙여넣으세요.
// 2. 특정 구글 드라이브 폴더에 저장하려면 아래 FOLDER_ID 따옴표 안에 폴더 ID를 넣으세요.
//    (비워 두면 '내 드라이브'에 [찰칵_네컷사진_제출함] 폴더가 자동으로 만들어집니다!)
// 3. 우측 상단 [배포] -> [새 배포] -> 유형: [웹 앱]
//    - 다음 사용자 인증 정보로 실행: 나(본인 이메일)
//    - 액세스 권한이 있는 사용자: 모든 사용자
//    -> [배포] 후 나오는 웹 앱 URL(https://script.google.com/macros/s/.../exec)을 복사하세요.
// 4. 포토부스 상단의 [🏫 드라이브] 버튼에 URL을 붙여넣고 [연결 테스트] 후 저장하세요!
// ============================================================

const FOLDER_ID = ''; // 예: '1AbCdEfGhIjKlMnOpQrStUvWxYz123456' (비워 두면 자동 폴더 생성)
const DEFAULT_FOLDER_NAME = '찰칵_네컷사진_제출함';

function getTargetFolder_() {
  if (FOLDER_ID && FOLDER_ID.trim()) {
    return DriveApp.getFolderById(FOLDER_ID.trim());
  }
  const folders = DriveApp.getFoldersByName(DEFAULT_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(DEFAULT_FOLDER_NAME);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// 선생님 설정 화면에서 [연결 테스트]를 누를 때 응답합니다.
function doGet() {
  try {
    const folder = getTargetFolder_();
    return jsonResponse_({
      ok: true,
      service: 'fourcut-booth',
      folderName: folder.getName(),
      folderUrl: folder.getUrl()
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: '폴더를 열 수 없습니다: ' + String(err)
    });
  }
}

// 학생이 [저장하기!]를 누를 때 자동으로 전송되는 사진을 구글 드라이브에 저장합니다.
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    if (!data.imageBase64) {
      return jsonResponse_({ ok: false, error: '사진 데이터가 비어 있습니다.' });
    }

    const folder = getTargetFolder_();
    const tz = Session.getScriptTimeZone() || 'Asia/Seoul';
    const stamp = Utilities.formatDate(new Date(), tz, 'yyyyMMdd_HHmmss');
    const safeStudent = String(data.studentName || '이름없음')
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, '_')
      .trim()
      .slice(0, 30) || '이름없음';

    const mimeType = data.mimeType === 'image/png' ? 'image/png' : 'image/jpeg';
    const ext = mimeType === 'image/png' ? 'png' : 'jpg';
    const layoutId = String(data.layoutId || '4cut').replace(/[^a-zA-Z0-9_-]/g, '');
    const fileName = stamp + '_' + safeStudent + '_' + layoutId + '.' + ext;

    const bytes = Utilities.base64Decode(data.imageBase64);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const file = folder.createFile(blob);

    return jsonResponse_({
      ok: true,
      fileId: file.getId(),
      fileName: file.getName(),
      folderName: folder.getName()
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: '저장 중 오류가 발생했습니다: ' + String(err)
    });
  }
}
