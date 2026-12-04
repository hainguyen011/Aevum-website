import React, { useEffect, useRef } from 'react';
import { attachCanvasMotionLifecycle } from '../utils/canvasMotionLifecycle';

/**
 * CoEvolutionMotion - 3D Collaborative Dream House Blueprint Studio
 * 
 * Ý tưởng độc đáo:
 * - 5 Bạn Pixel Agent đại diện cho 5 lĩnh vực chuyên môn cùng hợp tác kiến tạo
 *   một Ngôi Nhà Hoàn Mỹ trên chiếc bảng (theo đúng nét vẽ kiến trúc chuẩn).
 * - Từng bước hình dáng ngôi nhà xuất hiện lũy tiến (Additive Architectural Layers):
 *   + Bước 1 (Khảo sát & Nền móng): Bệ sân 3D, bậc tam cấp & ranh giới đất.
 *   + Bước 2 (Kiến trúc & Kết cấu): Khung tường chịu lực 3 gian (khối chính 2 tầng, gian trái, gian garage).
 *   + Bước 3 (Kỹ thuật Mái & Hiên đón): Hệ mái dốc kiên cố, mái hiên sảnh với 2 cột trụ.
 *   + Bước 4 (Tiện nghi & Cửa thông minh): Toàn bộ hệ cửa kính 6 khoang, ô thoáng tròn áp mái, cửa chính & cửa cuốn gara.
 *   + Bước 5 (Cảnh quan & Sinh thái): Cây xanh sân vườn, đường viền sinh thái và hoàn thiện bàn giao.
 * 
 * - Chuẩn hóa thiết kế:
 *   + KHÔNG dùng emoji.
 *   + Hiệu ứng gõ chữ chuyên nghiệp (Fixed-Anchor Typewriter), tuyệt đối không giật, không tràn màn hình.
 *   + Lời thoại chia làm 2 nhịp ngắn gọn, súc tích, mang tính chuyên môn cao nhưng dễ hiểu.
 *   + Nhịp điệu animation chậm rãi, thư thái và truyền cảm hứng.
 */
export const CoEvolutionMotion = ({ activeLang = 'vi' }) => {
  const canvasRef = useRef(null);
  const tickRef = useRef(0);

  const isVi = activeLang === 'vi';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth || 780;
    let height = 510;

    // ── 5 CHUYÊN MÔN CỘNG TÁC XÂY DỰNG NGÔI NHÀ ──
    const studyBuddies = [
      {
        id: 'survey',
        stepNumber: '01',
        title: isVi ? 'NỀN MÓNG' : 'FOUNDATION',
        summary: isVi ? 'Bệ sân & Nền móng vững chãi' : 'Survey & Ground Slab Plinth',
        beats: [
          isVi ? 'Khảo sát trắc địa, đầm chặt nền đất.' : 'Topographic survey, soil stabilized.',
          isVi ? 'Nền móng vững chãi, sẵn sàng thi công.' : 'Foundation locked, ready to build.'
        ],
        xRel: -0.34,
        yRel: 0.65,
        size: 72
      },
      {
        id: 'structure',
        stepNumber: '02',
        title: isVi ? 'KẾT CẤU' : 'STRUCTURE',
        summary: isVi ? 'Dựng khung tường chịu lực ba gian' : '3-Bay Structural Framing',
        beats: [
          isVi ? 'Dựng hệ tường chịu lực ba gian.' : 'Erecting 3-bay structural walls.',
          isVi ? 'Không gian tối ưu, chịu lực bền vững.' : 'Optimized volumes, enduring strength.'
        ],
        xRel: -0.17,
        yRel: 0.74,
        size: 76
      },
      {
        id: 'roof',
        stepNumber: '03',
        title: isVi ? 'HỆ MÁI' : 'ROOFING',
        summary: isVi ? 'Hệ mái dốc & Hiên sảnh che chở' : 'Pitched Roofs & Porch Canopy',
        beats: [
          isVi ? 'Lắp ghép hệ mái dốc và hiên đón.' : 'Assembling pitched gables and porch.',
          isVi ? 'Che mưa chắn nắng, vững vàng kiên cố.' : 'Weather-tight enclosure, climate-ready.'
        ],
        xRel: 0.0,
        yRel: 0.82,
        size: 82
      },
      {
        id: 'openings',
        stepNumber: '04',
        title: isVi ? 'TIỆN NGHI' : 'OPENINGS',
        summary: isVi ? 'Cửa sổ đón sáng & Cửa cuốn thông minh' : 'Smart Windows & Automated Doors',
        beats: [
          isVi ? 'Trổ hệ cửa sổ kính đón gió tự nhiên.' : 'Installing natural light window banks.',
          isVi ? 'Lắp cửa tự động, kích hoạt năng lượng.' : 'Automating entrances, power online.'
        ],
        xRel: 0.17,
        yRel: 0.74,
        size: 76
      },
      {
        id: 'landscape',
        stepNumber: '05',
        title: isVi ? 'HOÀN THIỆN' : 'LANDSCAPE',
        summary: isVi ? 'Cảnh quan sân vườn sinh thái' : 'Eco Garden & Ready for Living',
        beats: [
          isVi ? 'Quy hoạch cây xanh và sân vườn sinh thái.' : 'Planting shade tree & garden greens.',
          isVi ? 'Ngôi nhà hoàn tất, sẵn sàng an cư.' : 'Dream residence complete, move-in ready.'
        ],
        xRel: 0.34,
        yRel: 0.65,
        size: 72
      }
    ];

    // ── 1. DRAW 3D PERSPECTIVE FLOOR (SÀN LỚP HỌC 3D) ──
    const drawStudioFloor = (horizonY) => {
      const vpX = width * 0.5;
      const isLight = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';

      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.038)';
      ctx.lineWidth = 1.0;

      // Perspective floor rays radiating down from horizon
      for (let i = -7; i <= 7; i++) {
        const bottomX = vpX + i * (width * 0.088);
        ctx.beginPath();
        ctx.moveTo(vpX + i * 16, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Depth concentric lines
      for (let j = 1; j <= 5; j++) {
        const t = j / 5;
        const lineY = horizonY + Math.pow(t, 2.1) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
        ctx.stroke();
      }
      ctx.restore();
    };

    // ── 2. DRAW COLLABORATIVE DREAM HOUSE ARCHITECTURE TRÊN BẢNG ──
    // Chiếu trục đo kiến trúc đồng nhất (True Oblique Axonometric CAD + Painter Occlusion)
    // Đảm bảo mọi cạnh mái, tường, cửa sổ và nền sân khớp đỉnh 100%, không cắt đè nét chéo
    const drawCollaborativeHouse = (ox, oy, activeStep) => {
      const isLight = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';
      const boardFill = isLight ? '#F1F5F9' : '#080A12';
      const ink = isLight ? '#0F172A' : '#FFFFFF';
      const subtleInk = isLight ? 'rgba(15, 23, 42, 0.35)' : 'rgba(255, 255, 255, 0.38)';

      // Chiếu điểm 3D (x: ngang mặt tiền, y: chiều sâu ra sau-phải, z: chiều cao thẳng đứng)
      const p = (x, y, z = 0) => ({
        x: ox + x + y * 0.56,
        y: oy - z - y * 0.28 + x * 0.035,
      });

      const tracePoly = (pts) => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.closePath();
      };

      const paintFace = (pts, fill = boardFill, stroke = ink, lw = 1.3) => {
        tracePoly(pts);
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fill();
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.stroke();
        }
      };

      const drawSeg = (a, b, stroke = ink, lw = 1.2) => {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      };

      const drawFrontWindow = (x1, x2, y, z1, z2, cols = 2, rows = 2) => {
        paintFace([p(x1, y, z1), p(x2, y, z1), p(x2, y, z2), p(x1, y, z2)], boardFill, ink, 1.15);
        for (let c = 1; c < cols; c++) {
          const cx = x1 + ((x2 - x1) * c) / cols;
          drawSeg(p(cx, y, z1), p(cx, y, z2), subtleInk, 0.95);
        }
        for (let r = 1; r < rows; r++) {
          const rz = z1 + ((z2 - z1) * r) / rows;
          drawSeg(p(x1, y, rz), p(x2, y, rz), subtleInk, 0.95);
        }
      };

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // ───────────────────────────────────────────────
      // LAYER 1: KHẢO SÁT & NỀN MÓNG (Bước 0 trở đi)
      // ───────────────────────────────────────────────
      if (activeStep >= 0) {
        // Bệ nền sân vườn 3D (mặt trên, mặt trước, mặt phải)
        paintFace(
          [p(-106, -24, 0), p(88, -24, 0), p(88, 62, 0), p(-106, 62, 0)],
          boardFill,
          ink,
          1.25
        );
        paintFace(
          [p(-106, -24, 0), p(88, -24, 0), p(88, -24, -4), p(-106, -24, -4)],
          boardFill,
          ink,
          1.2
        );
        paintFace(
          [p(88, -24, 0), p(88, 62, 0), p(88, 62, -4), p(88, -24, -4)],
          boardFill,
          ink,
          1.2
        );

        // Lối đi & bậc tam cấp trước sảnh
        paintFace(
          [p(-20, -24, 0), p(4, -24, 0), p(4, -10, 0), p(-20, -10, 0)],
          boardFill,
          subtleInk,
          1.0
        );
        for (let s = 0; s < 3; s++) {
          const sy = -18 + s * 3;
          const sz = (s + 1) * 1.4;
          paintFace(
            [p(-17, sy, sz), p(1, sy, sz), p(1, sy + 2.5, sz), p(-17, sy + 2.5, sz)],
            boardFill,
            ink,
            1.0
          );
        }
      }

      // ───────────────────────────────────────────────
      // LAYER 2: KIẾN TRÚC & KẾT CẤU TƯỜNG (Bước 1 trở đi)
      // Sơn từ sau ra trước để nét nền phía sau bị che tự nhiên 100%
      // ───────────────────────────────────────────────
      if (activeStep >= 1) {
        // 1. Khối 2 tầng bên trái (thụt nhẹ ra sau y = 6)
        paintFace(
          [p(-68, 6, 0), p(-28, 6, 0), p(-28, 6, 52), p(-68, 6, 52)],
          boardFill,
          ink,
          1.3
        );

        // 2. Khối 2 tầng trung tâm (x: -28..12, y: 0..50, mái cao z: 54..82)
        // Mặt hồi bên phải trước (y: 0..50)
        paintFace(
          [p(12, 0, 0), p(12, 50, 0), p(12, 50, 54), p(12, 0, 54)],
          boardFill,
          ink,
          1.3
        );
        // Mặt tiền đầu hồi ngũ giác (y = 0)
        paintFace(
          [p(-28, 0, 0), p(12, 0, 0), p(12, 0, 54), p(-8, 0, 82), p(-28, 0, 54)],
          boardFill,
          ink,
          1.35
        );

        // 3. Khối Garage bên phải (x: 12..72, y: 2..48, cao tới mép mái z = 34, đỉnh hồi z = 50)
        // Mặt hồi bên phải Garage (ngũ giác đều khớp mái)
        paintFace(
          [p(72, 2, 0), p(72, 48, 0), p(72, 48, 34), p(72, 25, 50), p(72, 2, 34)],
          boardFill,
          ink,
          1.3
        );
        // Mặt tiền Garage (y = 2)
        paintFace(
          [p(12, 2, 0), p(72, 2, 0), p(72, 2, 34), p(12, 2, 34)],
          boardFill,
          ink,
          1.3
        );
      }

      // ───────────────────────────────────────────────
      // LAYER 3: KỸ THUẬT MÁI & HIÊN ĐÓN (Bước 2 trở đi)
      // ───────────────────────────────────────────────
      if (activeStep >= 2) {
        // Mái nghiêng khối trái (x: -71..-28, y: 4..28)
        paintFace(
          [p(-71, 4, 51), p(-28, 4, 51), p(-28, 28, 68), p(-71, 28, 68)],
          boardFill,
          ink,
          1.3
        );

        // Mái khối Garage bên phải (x: 12..75, y: 0..25 -> khớp đỉnh tường hồi z=50)
        paintFace(
          [p(12, 0, 33), p(75, 0, 33), p(75, 25, 50), p(12, 25, 50)],
          boardFill,
          ink,
          1.3
        );

        // Mái khối chính trung tâm (Mặt mái phải + viền mái đầu hồi trước)
        paintFace(
          [p(-8, -3, 84), p(-8, 52, 84), p(15, 52, 53), p(15, -3, 53)],
          boardFill,
          ink,
          1.35
        );
        // Đường sống nóc & viền diềm mái đầu hồi cân xứng
        drawSeg(p(-31, -3, 53), p(-8, -3, 84), ink, 1.55);
        drawSeg(p(-8, -3, 84), p(15, -3, 53), ink, 1.55);
        drawSeg(p(-31, -3, 53), p(-28, 0, 54), ink, 1.15);

        // Mái che hiên sảnh đón (x: -23..7, nhô trước y: -11..0)
        paintFace(
          [p(-23, -11, 25), p(7, -11, 25), p(-8, -11, 33)],
          boardFill,
          ink,
          1.3
        );
        paintFace(
          [p(-8, -11, 33), p(-8, 0, 33), p(7, 0, 25), p(7, -11, 25)],
          boardFill,
          ink,
          1.25
        );
        // Hai cột chống hiên thẳng đứng cân xứng
        drawSeg(p(-20, -10, 4), p(-20, -10, 25), ink, 1.4);
        drawSeg(p(4, -10, 4), p(4, -10, 25), ink, 1.4);
      }

      // ───────────────────────────────────────────────
      // LAYER 4: CỬA SỔ, CỬA CHÍNH & CỬA CUỐN GARA (Bước 3 trở đi)
      // ───────────────────────────────────────────────
      if (activeStep >= 3) {
        // Ô thoáng tròn áp mái trung tâm (đặt đúng tâm đỉnh đầu hồi x = -8, y = 0, z = 67)
        const atticC = p(-8, 0, 67);
        ctx.fillStyle = boardFill;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.arc(atticC.x, atticC.y, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawSeg({ x: atticC.x - 4.2, y: atticC.y }, { x: atticC.x + 4.2, y: atticC.y }, subtleInk, 0.9);
        drawSeg({ x: atticC.x, y: atticC.y - 4.2 }, { x: atticC.x, y: atticC.y + 4.2 }, subtleInk, 0.9);

        // Cửa sổ 3 khoang tầng 2 khối chính
        drawFrontWindow(-20, 4, 0, 33, 48, 3, 2);

        // Cửa chính sảnh đón dưới mái hiên
        paintFace([p(-14, 0, 4), p(-2, 0, 4), p(-2, 0, 22), p(-14, 0, 22)], boardFill, ink, 1.2);
        drawSeg(p(-4.5, 0, 11), p(-4.5, 0, 14.5), ink, 1.3);

        // Cửa sổ tầng 2 & tầng 1 khối trái
        drawFrontWindow(-59, -37, 6, 31, 45, 3, 2);
        drawFrontWindow(-59, -37, 6, 8, 22, 3, 2);

        // Cửa cuốn Garage (y = 2, x: 22..62, z: 0..27)
        paintFace([p(22, 2, 0), p(62, 2, 0), p(62, 2, 27), p(22, 2, 27)], boardFill, ink, 1.25);
        for (let r = 1; r <= 3; r++) {
          const rz = r * 6.5;
          drawSeg(p(22, 2, rz), p(62, 2, rz), subtleInk, 0.95);
        }

        // Cửa sổ hông phải Garage (trên mặt hồi x = 72)
        paintFace(
          [p(72, 16, 11), p(72, 34, 11), p(72, 34, 24), p(72, 16, 24)],
          boardFill,
          ink,
          1.15
        );
        drawSeg(p(72, 25, 11), p(72, 25, 24), subtleInk, 0.9);
        drawSeg(p(72, 16, 17.5), p(72, 34, 17.5), subtleInk, 0.9);
      }

      // ───────────────────────────────────────────────
      // LAYER 5: CÂY XANH & HOÀN THIỆN CẢNH QUAN (Bước 4)
      // ───────────────────────────────────────────────
      if (activeStep >= 4) {
        // Cây cảnh quan sân vườn bên trái (-92, 10)
        const treeBase = p(-92, 10, 0);
        const treeTop = p(-92, 10, 22);
        drawSeg(treeBase, p(-92, 10, 11), ink, 1.4);

        ctx.fillStyle = boardFill;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(treeTop.x, treeTop.y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Viền cỏ sân vườn gọn gàng bên trái
        drawSeg(p(-106, 22, 0), p(-68, 22, 0), subtleInk, 1.0);

        // Điểm nhấn hoàn tất trên đỉnh nóc nhà
        const starPos = p(12, 38, 86);
        ctx.fillStyle = ink;
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('✦', starPos.x, starPos.y);
      }

      ctx.restore();
    };

    // ── 3. DRAW MINIMALIST SQUARE BLACKBOARD (CHIẾC BẢNG BẢN VẼ TỐI GIẢN) ──
    const drawSquareBlackboard = (activeBuddy, activeIndex) => {
      const isCompact = width < 480;
      const bWidth = Math.min(width * (isCompact ? 0.92 : 0.74), 440);
      const bHeight = isCompact ? 196 : 224;
      const bx = width * 0.5 - bWidth / 2;
      const by = isCompact ? 10 : 16;
      const isLight = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';

      ctx.save();

      // Đổ bóng êm phía sau bảng
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(0, 0, 0, 0.65)';
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(bx + 4, by + 6, bWidth, bHeight, 6);
        ctx.fill();
      }

      // Mặt bảng đá phiến tối giản (Hoặc bản vẽ sáng thanh lịch trong Light Mode)
      ctx.fillStyle = isLight ? '#F1F5F9' : '#080A12';
      ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.18)' : 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.3;

      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(bx, by, bWidth, bHeight, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(bx, by, bWidth, bHeight);
        ctx.strokeRect(bx, by, bWidth, bHeight);
      }

      // Dòng trên cùng: Số bước & Tiêu đề chuyên môn (Không emoji)
      ctx.font = isCompact ? '9px "JetBrains Mono", monospace' : '10px "JetBrains Mono", monospace';
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.5)';
      ctx.textAlign = 'left';
      ctx.fillText(`${activeBuddy.stepNumber} / 05  •  ${activeBuddy.title}`, bx + (isCompact ? 12 : 16), by + 20);

      ctx.textAlign = 'right';
      ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
      ctx.fillText(
        isCompact
          ? (isVi ? 'NGÔI NHÀ TƯƠNG LAI' : 'RESIDENTIAL SANCTUARY')
          : (isVi ? 'BẢN VẼ: NGÔI NHÀ TƯƠNG LAI' : 'BLUEPRINT: RESIDENTIAL SANCTUARY'),
        bx + bWidth - (isCompact ? 12 : 16),
        by + 20
      );

      // Đường kẻ mỏng ngăn cách header
      ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.1)' : 'rgba(255, 255, 255, 0.08)';
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(bx + 12, by + 28);
      ctx.lineTo(bx + bWidth - 12, by + 28);
      ctx.stroke();
      ctx.setLineDash([]);

      // Phần giữa: Bản vẽ ngôi nhà lũy tiến theo từng bước (tự co giãn vừa khít bảng trên mobile)
      const houseOx = bx + bWidth * 0.5 - 4;
      const houseOy = by + (isCompact ? 120 : 140);
      const houseScale = Math.min(1, (bWidth - 34) / 280);
      ctx.save();
      ctx.translate(houseOx, houseOy);
      ctx.scale(houseScale, houseScale);
      ctx.translate(-houseOx, -houseOy);
      drawCollaborativeHouse(houseOx, houseOy, activeIndex);
      ctx.restore();

      // Phần đáy bảng: 5 chấm tiến trình thanh lịch
      const dotY = by + bHeight - 16;
      const dotSpacing = isCompact ? 12 : 14;
      const dotStartX = bx + (isCompact ? 18 : 24);

      for (let d = 0; d < 5; d++) {
        const dx = dotStartX + d * dotSpacing;
        const isPastOrCurrent = d <= activeIndex;
        const isCurrent = d === activeIndex;

        ctx.beginPath();
        ctx.arc(dx, dotY, isCurrent ? 3.0 : 2.0, 0, Math.PI * 2);
        if (isCurrent) {
          ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
          ctx.fill();
        } else if (isPastOrCurrent) {
          ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.65)';
          ctx.fill();
        } else {
          ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.2)' : 'rgba(255, 255, 255, 0.2)';
          ctx.fill();
        }
      }

      // Dòng tóm tắt tiến trình bên phải đáy bảng (Không emoji)
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.75)' : 'rgba(255, 255, 255, 0.7)';
      ctx.textAlign = 'right';
      ctx.fillText(activeBuddy.summary, bx + bWidth - 16, by + bHeight - 13);

      ctx.restore();
    };

    // ── 4. DRAW BIG PIXEL AGENT (WITH SOLID BLACK CAPSULE EYES) ──
    const drawBigAgent = ({
      x,
      y,
      size = 76,
      tilt = 0,
      lookX = 0,
      lookY = -2,
      isBlink = false,
      isSpeaking = false,
      bob = 0
    }) => {
      const isLight = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';
      ctx.save();

      // Soft 3D Floor Shadow
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.15)' : 'rgba(0, 0, 0, 0.55)';
      ctx.beginPath();
      ctx.ellipse(x, y + size / 2 + 10, size * 0.44, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Translate to Agent Body
      ctx.translate(x, y + bob);
      ctx.rotate(tilt);

      const radius = size * 0.28;

      // Subtle glow border when speaking
      if (isSpeaking) {
        ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 3.2;
        if (ctx.roundRect) {
          ctx.beginPath();
          ctx.roundRect(-size / 2 - 4, -size / 2 - 4, size + 8, size + 8, radius + 2);
          ctx.stroke();
        }
      }

      // Squircle Body with subtle 3D lighting in Light Mode
      if (isLight) {
        const bodyGrad = ctx.createLinearGradient(0, -size / 2, 0, size / 2);
        bodyGrad.addColorStop(0, '#FFFFFF');
        bodyGrad.addColorStop(0.7, '#F8FAFC');
        bodyGrad.addColorStop(1, '#E2E8F0');
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = isSpeaking ? '#0F172A' : 'rgba(15, 23, 42, 0.28)';
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = isSpeaking ? '#FFFFFF' : 'rgba(255, 255, 255, 0.45)';
      }
      ctx.lineWidth = isSpeaking ? 2.2 : 1.4;

      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(-size / 2, -size / 2, size, size, radius);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(-size / 2, -size / 2, size, size);
      }

      // Pure Solid Black Capsule Eyes (NO dots, NO smile curves)
      const eyeW = Math.max(5.0, size * 0.155);
      const eyeH = isBlink ? 2.5 : (isSpeaking ? size * 0.38 : size * 0.34);
      const eyeR = eyeW / 2;
      const eyeY = -eyeH / 2 + lookY;
      const leftEyeX = -size * 0.18 - eyeW / 2 + lookX;
      const rightEyeX = size * 0.18 - eyeW / 2 + lookX;

      ctx.fillStyle = '#0A0B0F';
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(leftEyeX, eyeY, eyeW, eyeH, eyeR);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(rightEyeX, eyeY, eyeW, eyeH, eyeR);
        ctx.fill();
      } else {
        ctx.fillRect(leftEyeX, eyeY, eyeW, eyeH);
        ctx.fillRect(rightEyeX, eyeY, eyeW, eyeH);
      }

      // Subtle sparkle
      if (isSpeaking) {
        ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText('✦', -size * 0.5 - 6, -size * 0.35);
        ctx.fillText('✦', size * 0.5 + 6, -size * 0.45);
      }

      ctx.restore();
    };

    // ── 5. PROFESSIONAL FIXED-ANCHOR TYPING TEXT (CHỐNG GIẬT TUYỆT ĐỐI) ──
    const drawFixedAnchorTypingText = ({
      agentX,
      agentY,
      agentSize = 76,
      beats = [],
      phaseTick = 0
    }) => {
      let activeText = '';
      let progress = 0;
      let alpha = 1.0;
      let isTypingActive = false;

      // Phân chia 2 nhịp thoại (tổng 450 ticks = ~7.5s):
      // Nhịp 1: tick 20 -> 215
      // Nhịp 2: tick 225 -> 425
      if (phaseTick >= 20 && phaseTick < 215) {
        activeText = beats[0] || '';
        const beatTick = phaseTick - 20;
        progress = Math.max(0, Math.min(1, beatTick / 85));
        isTypingActive = beatTick < 165;
        if (beatTick > 165) {
          alpha = Math.max(0, (215 - phaseTick) / 30);
        }
      } else if (phaseTick >= 225 && phaseTick < 425) {
        activeText = beats[1] || '';
        const beatTick = phaseTick - 225;
        progress = Math.max(0, Math.min(1, beatTick / 85));
        isTypingActive = beatTick < 165;
        if (phaseTick > 390) {
          alpha = Math.max(0, (425 - phaseTick) / 35);
        }
      } else {
        return;
      }

      if (!activeText || alpha <= 0.02) return;

      const charCount = Math.floor(progress * activeText.length);
      const typedSubstring = activeText.slice(0, charCount);

      // Con trỏ nhấp nháy ▍
      const isCursorBlink = Math.floor(phaseTick / 16) % 2 === 0;
      const cursor = isTypingActive && isCursorBlink ? '▍' : '';

      ctx.save();
      ctx.globalAlpha = alpha;

      ctx.font = width < 480
        ? '500 10.5px "JetBrains Mono", system-ui, monospace'
        : '500 12.5px "JetBrains Mono", system-ui, monospace';

      // Fixed Anchor: Neo vị trí đầu câu để loại bỏ hoàn toàn rung lắc
      const fullTextWidth = ctx.measureText(activeText).width;
      let startX = agentX - fullTextWidth / 2;

      // Giới hạn an toàn trong khung nhìn
      const padding = 16;
      if (startX < padding) {
        startX = padding;
      } else if (startX + fullTextWidth > width - padding) {
        startX = width - padding - fullTextWidth;
      }

      const textY = agentY - agentSize / 2 - 20;
      const isLight = typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light';

      // Đổ bóng tương phản cao
      ctx.shadowColor = isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.95)';
      ctx.shadowBlur = isLight ? 3 : 6;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 1;

      // Vẽ văn bản cố định startX (textAlign: 'left')
      ctx.fillStyle = isLight ? '#0F172A' : '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(typedSubstring + cursor, startX, textY);

      ctx.restore();
    };

    // ── CHU TRÌNH ANIMATION CHẬM RÃI & BÌNH THẢN ──
    const PHASE_PER_AGENT = 450; // ~7.5 giây cho mỗi agent
    const TOTAL_CYCLE = PHASE_PER_AGENT * studyBuddies.length; // ~37.5 giây trọn chu trình

    const drawFrame = (_ctx, nextWidth, nextHeight, { advanceTick = true } = {}) => {
      width = nextWidth;
      height = nextHeight;
      if (advanceTick) tickRef.current++;
      const tick = tickRef.current;

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;

      const isCompact = width < 480;
      const agentScale = isCompact ? Math.max(0.68, width / 480) : 1;

      // 1. Đường chân trời sàn lớp học
      const horizonY = isCompact ? 214 : 248;
      drawStudioFloor(horizonY);

      // 2. Tính toán agent & bước hiện tại
      const cycleTick = tick % TOTAL_CYCLE;
      const activeIndex = Math.floor(cycleTick / PHASE_PER_AGENT);
      const activePhaseTick = cycleTick % PHASE_PER_AGENT;
      const activeBuddy = studyBuddies[activeIndex];

      // 3. Vẽ chiếc bảng bản vẽ ngôi nhà lũy tiến
      drawSquareBlackboard(activeBuddy, activeIndex);

      // 4. Vẽ 5 bạn Pixel Agent trong không gian 3D
      studyBuddies.forEach((ag, idx) => {
        const ax = centerX + ag.xRel * width;
        const ay = height * ag.yRel;
        const drawnSize = ag.size * agentScale;
        const isSpeaking = idx === activeIndex;

        // Nhún nhẹ nhàng khi phát biểu
        const speakingHop = isSpeaking ? -Math.abs(Math.sin(tick * 0.055)) * 4.5 : 0;
        const bob = Math.sin(tick * 0.024 + idx * 1.3) * 3.2 + speakingHop;
        const isBlink = (tick + idx * 60) % 160 < 6;

        // Hướng ánh mắt tương tác:
        // Bạn đang nói nhìn nhẹ lên bảng & người dùng.
        // Các bạn còn lại quay đầu nhìn bạn đang nói.
        let lookX = 0;
        let lookY = -3;

        if (isSpeaking) {
          lookX = Math.sin(tick * 0.03) * 2;
          lookY = -4;
        } else {
          const speakerX = centerX + activeBuddy.xRel * width;
          const speakerY = height * activeBuddy.yRel;
          const dx = speakerX - ax;
          const dy = speakerY - ay;
          const dist = Math.hypot(dx, dy) || 1;
          lookX = (dx / dist) * 3.5;
          lookY = (dy / dist) * 2.2;
        }

        const tilt = isSpeaking
          ? Math.sin(tick * 0.04) * 0.03
          : (ax < centerX ? 0.03 : -0.03);

        // Vẽ Big Pixel Agent
        drawBigAgent({
          x: ax,
          y: ay,
          size: drawnSize,
          tilt,
          lookX,
          lookY,
          isBlink,
          isSpeaking,
          bob
        });

        // Nếu là agent đang phát biểu -> Vẽ hiệu ứng gõ chữ chống giật, không dùng khung hộp
        if (isSpeaking) {
          drawFixedAnchorTypingText({
            agentX: ax,
            agentY: ay + bob,
            agentSize: drawnSize,
            beats: ag.beats,
            phaseTick: activePhaseTick
          });

          // Đốm sáng phấn nhẹ nhàng bay lên bảng
          if (activePhaseTick > 40 && activePhaseTick < 390) {
            const pBeam = ((activePhaseTick - 40) % 90) / 90;
            const beamX = ax + (centerX - ax) * pBeam * 0.7;
            const beamY = (ay + bob - drawnSize / 2 - 32) - pBeam * 50;
            const sparkAlpha = Math.sin(pBeam * Math.PI) * 0.6;

            ctx.save();
            ctx.fillStyle = `rgba(255, 255, 255, ${sparkAlpha})`;
            ctx.font = '9px "JetBrains Mono", monospace';
            ctx.fillText('✦', beamX, beamY);
            ctx.restore();
          }
        }
      });
    };

    return attachCanvasMotionLifecycle({
      canvas,
      getHeight: () => {
        const w = canvas.parentElement?.clientWidth || 520;
        return w < 480 ? 440 : 510;
      },
      onDraw: drawFrame,
      threshold: 0.08
    });
  }, [isVi]);

  return (
    <div className="w-full h-full min-h-[430px] sm:min-h-[520px] flex items-center justify-center relative select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ background: 'transparent' }}
      />
    </div>
  );
};

export default CoEvolutionMotion;
