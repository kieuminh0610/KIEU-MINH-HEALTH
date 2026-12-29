"""Làm trọn một video. Dùng: python3 lam_video.py <thư mục video> [--nhanh]
Âm thanh, theo thứ tự ưu tiên nếu có trong thư mục video:
  bai-hat-hoan-chinh.(wav|mp3|m4a)  bài đã có giọng hát trọn vẹn (vd. Suno gói trả phí), thay hẳn nhạc của khung
  giong-hat.(wav|mp3|m4a)           bản thu chỉ có giọng, ghép lên nhạc nền; lệch nhịp thì sửa giong-hat.txt (số giây dời, vd. -0.35)
  không có gì                       nhạc nền kèm giai điệu dẫn, CHƯA có giọng hát: chỉ là bản nháp
--nhanh: dùng lại xuat/hinh.mp4, chỉ ghép lại âm thanh."""
import subprocess as sp, sys, os, json, glob
D = sys.argv[1]; K = os.path.dirname(os.path.abspath(__file__)); X = f'{D}/xuat'
run = lambda *a: sp.run(a, check=True)
tim = lambda n: next(iter(sorted(sum((glob.glob(f'{D}/{n}.{e}') for e in ('wav', 'mp3', 'm4a')), []))), None)
run(sys.executable, f'{K}/nhac.py', D)
if '--nhanh' not in sys.argv: run('node', f'{K}/dung.js', D, 'phim')
dai = json.load(open(f'{X}/loi.json'))['thoi_luong']; ca, giong = tim('bai-hat-hoan-chinh'), tim('giong-hat')
chuan = 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000'
if ca: vao, loc, loai = ['-i', ca], f'[1:a]{chuan},apad[a]', 'bài hát hoàn chỉnh'
elif giong:
    doi = float(open(f'{D}/giong-hat.txt').read()) if os.path.exists(f'{D}/giong-hat.txt') else 0.0
    dich = f'adelay={int(doi*1000)}:all=1' if doi >= 0 else f'atrim=start={-doi},asetpts=PTS-STARTPTS'
    vao = ['-i', f'{X}/nhac-nen.wav', '-i', giong]; loai = 'giọng hát + nhạc nền'
    loc = (f'[2:a]{dich},aresample=44100,aformat=channel_layouts=stereo,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=8:release=160,loudnorm=I=-15:TP=-2,aresample=44100,'
           f'aecho=0.8:0.6:60|110:0.16|0.10,apad,asplit[v][k];[1:a]volume=-3dB[n];[n][k]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=250[n2];[n2][v]amix=inputs=2:duration=first:normalize=0,{chuan},apad[a]')
else: vao, loc, loai = ['-i', f'{X}/nhac-co-giai-dieu.wav'], f'[1:a]{chuan},apad[a]', 'giai điệu dẫn, CHƯA có giọng hát'
run('ffmpeg', '-y', '-loglevel', 'error', '-i', f'{X}/hinh.mp4', *vao, '-filter_complex', loc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(dai), '-movflags', '+faststart', f'{X}/video.mp4')
json.dump({'am_thanh': loai, 'co_giong_hat': bool(ca or giong)}, open(f'{X}/thong-tin.json', 'w'), ensure_ascii=False)
print('Xong:', f'{X}/video.mp4', '|', loai)
