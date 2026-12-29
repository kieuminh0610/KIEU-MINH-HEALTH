"""Kiểm tra gói đăng. Dùng:
  python3 kiem_tra.py <thư mục video>                          kiểm tra bản nháp
  python3 kiem_tra.py <thư mục video> --ghi-duyet "<nguyên văn lời duyệt>"   CHỈ chạy sau khi chủ kênh nhắn duyệt đúng video này
  python3 kiem_tra.py <thư mục video> --truoc-khi-dang         bắt buộc ngay trước khi đăng; dừng nếu bản đăng khác bản đã duyệt"""
import json, sys, os, re, hashlib, subprocess as sp, datetime
D = sys.argv[1]; X = f'{D}/xuat'; V = f'{X}/video.mp4'; f = f'{D}/dang-bai.json'; J = json.load(open(f)); loi, nhac = [], []
def dau():
    h = hashlib.sha256(open(V, 'rb').read()); h.update(json.dumps({k: J[k] for k in ('facebook', 'tiktok', 'youtube')}, sort_keys=True, ensure_ascii=False).encode()); return h.hexdigest()
if not os.path.exists(V): sys.exit('LỖI: chưa có xuat/video.mp4')
p = json.loads(sp.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', V])); v = next(s for s in p['streams'] if s['codec_type'] == 'video'); s = float(p['format']['duration'])
if (v['width'], v['height']) != (1080, 1920): loi.append(f"khung hình {v['width']}x{v['height']}, cần 1080x1920")
if not any(q['codec_type'] == 'audio' for q in p['streams']): loi.append('video không có tiếng')
if not 3 <= s <= 90: loi.append(f'dài {s:.0f}s; Facebook Reels qua Buffer chỉ nhận 3-90s')
if os.path.getsize(V) > 100 * 2 ** 20: loi.append('video trên 100 MB, quá mức tải lên của công cụ Buffer')
# Giới hạn theo trang trợ giúp Buffer (xem 12/2026); tiêu đề YouTube tối đa 100 ký tự
for ten, chu, han in (('Facebook', J['facebook']['text'], 5000), ('TikTok', J['tiktok']['text'], 2200), ('YouTube mô tả', J['youtube']['text'], 5000), ('YouTube tiêu đề', J['youtube']['title'], 100)):
    n = len(chu.encode('utf-16-le')) // 2
    if not chu.strip(): loi.append(f'{ten}: trống')
    if n > han: loi.append(f'{ten}: {n} ký tự, tối đa {han}')
if re.search('[<>]', J['youtube']['title'] + J['youtube']['text']): loi.append('YouTube không nhận ký tự < hoặc >')
het = '\n'.join([J['facebook']['text'], J['tiktok']['text'], J['youtube']['title'], J['youtube']['text'], open(f'{X}/loi.srt').read(), open(f'{D}/canh.js').read()]).lower()
for m in ('chữa khỏi', 'khỏi hẳn', 'cam kết', 'thần kỳ', 'thần dược', 'bỏ thuốc', 'ngưng thuốc', 'ngừng thuốc', 'không cần bác sĩ', 'thải độc', 'trị dứt', '100%', 'tan huyết khối'):
    if m in het: loi.append(f'có cụm "{m}": đọc lại câu đó, viết lại nếu là lời hứa hoặc lời khuyên không an toàn')
for m in J.get('khong_nhac_den', []):
    if m.lower() in het: loi.append(f'chủ kênh đã yêu cầu không nhắc đến "{m}"')
if not J.get('nguon'): loi.append('thiếu danh sách nguồn')
if not json.load(open(f'{X}/thong-tin.json'))['co_giong_hat']: nhac.append('video chưa có giọng hát')
if '[' in het.split('const ')[0] : nhac.append('còn dấu ngoặc vuông trong bài, xem có phải chỗ chưa điền không')
for x in nhac: print('LƯU Ý:', x)
if loi: print('\n'.join('LỖI: ' + x for x in loi)); sys.exit(1)
if '--ghi-duyet' in sys.argv:
    q = sys.argv[sys.argv.index('--ghi-duyet') + 1]; J['duyet'] = {'loi_duyet': q, 'luc': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'dau_van_tay': dau()}; J['trang_thai'] = 'APPROVED'
    json.dump(J, open(f, 'w'), ensure_ascii=False, indent=2); print('Đã ghi duyệt.')
elif '--truoc-khi-dang' in sys.argv:
    d = J.get('duyet') or {}
    if J.get('trang_thai') != 'APPROVED' or not d.get('loi_duyet'): sys.exit('DỪNG: chủ kênh chưa duyệt video này')
    if d.get('dau_van_tay') != dau(): sys.exit('DỪNG: video hoặc lời bài đã đổi sau khi duyệt, cần duyệt lại')
    if J.get('da_dang'): sys.exit(f"DỪNG: đã gửi sang Buffer rồi: {J['da_dang']}")
    print('ĐƯỢC PHÉP ĐĂNG: đúng bản đã duyệt.')
else: print(f'Đạt: {s:.1f}s, {os.path.getsize(V)/2**20:.1f} MB. Trạng thái: {J.get("trang_thai")}')
