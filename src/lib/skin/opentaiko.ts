import type { DancerConfig, DanLayout, SkinLayout, SkinManifest } from './types';

/*
 * Compatibility with OpenTaiko / TJAPlayer3-format skin folders.
 *
 * No skin assets ship with this app. This module only describes the folder
 * layout and config files of that format, so users can load skins they have.
 */

const G = 'Graphics/5_Game';
const BG = `${G}/5_Background/Normal`;

/** OpenTaiko 1920x1080 layout (values from its default skin's GameConfig.ini, 1P). */
export const OPENTAIKO_LAYOUT: SkinLayout = {
  noteSize: [195, 195],
  scrollField: [523, 286],
  // Game_Notes_Interval (960) * Resolution.X / 1280
  pxPer4Beats: 1440,
  seNotesOffset: [-8, 198],
  seNoteSize: [204, 45],
  lane: [499, 287],
  laneSub: [499, 488],
  judge: [554, 234],
  judgeMove: [0, 20],
  judgeRows: 5,
  notesAnime: true,
  taikoBackground: [0, 276],
  taikoFrame: [495, 204],
  taiko: [303, 324],
  combo: [391, 406],
  comboEx: [391, 408],
  comboEx4: [391, 403],
  comboPadding: [51, 51, 45],
  comboSize: [60, 72],
  comboText: [391, 446],
  courseSymbol: [-4, 355],
  score: [25, 343],
  scorePadding: 31,
  scoreSize: [39, 51],
  gauge: [719, 208],
  gaugeRect: [0, 0, 1050, 76],
  gaugeClearText: [1671, 244],
  gaugeClearTextRect: [4, 77, 92, 34],
  gaugeClearTextClearRect: [104, 77, 92, 34],
  gaugeCells: 50,
  soul: [1776, 186],
  soulFire: [1672, 61],
  soulFireFrames: 8,
  flyingStart: [620, 352],
  flyingEnd: [1833, 240],
  flyingSine: 330,
  notesFlash: [270, 270, 16],
  hitExplosion: [424, 186],
  hitExplosionFrames: 7,
  gogoFire: [342, 89],
  gogoFireFrames: 7,
  balloon: [565, 168],
  balloonFrame: [565, 133],
  balloonNumber: [636, 295],
  balloonNumberSize: [95, 113],
  balloonNumberInterval: [83, 0],
  rollFrame: [218, -3],
  rollFrameFrames: 5,
  rollNumber: [383, 209],
  rollNumberScale: 1,
  balloonNumberScale: 0.879,
  balloonDigitInterval: 0,
  title: [1890, 63],
  titleMaxWidth: 990,
  titleFontSize: 54,
  subtitleFontSize: 30,
  bgUpHeight: 288,
  bgDownY: 540,
  loadingPlate: [960, 540],
  loadingTitle: [960, 420],
  loadingSubtitle: [960, 488],
  loadingTitleFontSize: 62,
  loadingTitleMaxWidth: 1065,
  loadingTitleOutline: 0,
  loadingTitleLetterSpacing: 0,
  loadingSubtitleMaxWidth: 1065,
  loadingSubtitleFontSize: 40,
  loadingCharaMove: [375, -120],
  loadingTitleColor: '#ffffff',
  loadingTitleStroke: '#000000',
  loadingSubtitleColor: '#000000',
  loadingSubtitleStroke: '',
  scoreRank: [130, 190],
  comboBalloon: [253, -11],
  comboBalloonNumber: [277, 54],
  comboBalloonNumberEx: [277, 54],
  comboBalloonNumberSize: [80, 93],
  comboBalloonNumberInterval: [68, 0],
  comboBalloonText: [606, 99],
  comboBalloonTextEx: [606, 99],
  comboBalloonTextRect: [0, 186, 150, 46],
  comboBalloonStyle: 'opentaiko',
  comboBalloonGroupCenterX: 166,
  comboBalloonDigitTop: 63,
  comboBalloonLabelTop: 97,
  comboBalloonSpacing: [43, 36],
  comboBalloonSqueeze: 0.85,
  genre: [1482, 105],
  genreFontSize: 24,
  nameplate: [0, 450],
  gogoSplash: {
    frame: [345, 690, 31],
    frameMs: 15,
    x: [120, 450, 780, 1140, 1470, 1740],
    y: [1100, 1090, 1080, 1080, 1090, 1100],
    rotate: true,
  },
  nameplateScale: 1,
  nameplateOutline: true,
  scoreAdd: [27, 279],
  loadingTransition: 'curtain',
  loadingTitleNoSubtitleOffset: 15,
};

/**
 * Asset paths, relative to the skin root. These are the same relative paths an
 * OpenTaiko skin folder uses, so any OpenTaiko-format skin folder can be loaded
 * with this manifest (its GameConfig.ini is applied on top, see loader.ts).
 */
export const OPENTAIKO_MANIFEST: SkinManifest = {
  id: 'opentaiko-format',
  name: 'OpenTaiko 형식 스킨',
  resolution: [1920, 1080],
  font: 'Fonts/MPLUSRounded1c-Medium.ttf',
  images: {
    notes: `${G}/Notes.png`,
    seNotes: `${G}/SENotes.png`,
    judge: `${G}/Judge.png`,
    bar: `${G}/Bar.png`,
    barBranch: `${G}/Bar_Branch.png`,
    mine: `${G}/Mine.png`,
    laneBackground: `${G}/12_Lane/Background_Main.png`,
    laneSub: `${G}/12_Lane/Background_Sub.png`,
    laneGogo: `${G}/12_Lane/Background_GoGo.png`,
    laneBaseNormal: `${G}/12_Lane/Base_Normal.png`,
    laneBaseExpert: `${G}/12_Lane/Base_Expert.png`,
    laneBaseMaster: `${G}/12_Lane/Base_Master.png`,
    laneTextNormal: `${G}/12_Lane/Text_Normal.png`,
    laneTextExpert: `${G}/12_Lane/Text_Expert.png`,
    laneTextMaster: `${G}/12_Lane/Text_Master.png`,
    laneRed: `${G}/12_Lane/Red.png`,
    laneBlue: `${G}/12_Lane/Blue.png`,
    laneYellow: `${G}/12_Lane/Yellow.png`,
    taikoBackground: `${G}/6_Taiko/1P_Background.png`,
    taikoFrame: `${G}/6_Taiko/1P_Frame.png`,
    taikoBase: `${G}/6_Taiko/Base.png`,
    taikoDon: `${G}/6_Taiko/Don.png`,
    taikoKa: `${G}/6_Taiko/Ka.png`,
    combo: `${G}/6_Taiko/Combo.png`,
    comboMedium: `${G}/6_Taiko/Combo_Midium.png`,
    comboBig: `${G}/6_Taiko/Combo_Big.png`,
    comboHuge: `${G}/6_Taiko/Combo_Huge.png`,
    comboText: `${G}/6_Taiko/Combo_Text.png`,
    score: `${G}/6_Taiko/Score.png`,
    courseEasy: `${G}/4_CourseSymbol/Easy.png`,
    courseNormal: `${G}/4_CourseSymbol/Normal.png`,
    courseHard: `${G}/4_CourseSymbol/Hard.png`,
    courseOni: `${G}/4_CourseSymbol/Oni.png`,
    courseDan: `${G}/4_CourseSymbol/Dan.png`,
    courseEdit: `${G}/4_CourseSymbol/Edit.png`,
    gaugeBase: `${G}/7_Gauge/1P_Base.png`,
    gaugeFill: `${G}/7_Gauge/1P.png`,
    gaugeClear: `${G}/7_Gauge/Clear.png`,
    soul: `${G}/7_Gauge/Soul.png`,
    soulFire: `${G}/7_Gauge/Fire.png`,
    soulExplosion: `${G}/7_Gauge/1P_Explosion.png`,
    hitExplosion: `${G}/10_Effects/Hit/Explosion.png`,
    gogoFire: `${G}/10_Effects/Fire.png`,
    balloon: `${G}/11_Balloon/Balloon.png`,
    balloonBreaking0: `${G}/11_Balloon/Breaking_0.png`,
    balloonBreaking1: `${G}/11_Balloon/Breaking_1.png`,
    balloonBreaking2: `${G}/11_Balloon/Breaking_2.png`,
    balloonBreaking3: `${G}/11_Balloon/Breaking_3.png`,
    balloonBreaking4: `${G}/11_Balloon/Breaking_4.png`,
    balloonBreaking5: `${G}/11_Balloon/Breaking_5.png`,
    rollNumber: `${G}/11_Balloon/Number_Roll.png`,
    rollFrame: `${G}/11_Balloon/Roll.png`,
    bgUpBase: `${BG}/Up/0/BG_Red.png`,
    bgUpBaseClear: `${BG}/Up/0/BG_Clear.png`,
    bgUpDot: `${BG}/Up/0/Dot_Red.png`,
    bgUpDotClear: `${BG}/Up/0/Dot_Clear.png`,
    bgUpDango: `${BG}/Up/0/Dango_Red.png`,
    bgUpDangoClear: `${BG}/Up/0/Dango_Clear.png`,
    bgDown: `${BG}/Down/0/Down.png`,
    bgDownClear: `${BG}/Down/0/Down_Clear.png`,
    bgDownScroll: `${BG}/Down/0/Down_Scroll.png`,
    footer: `${G}/8_Footer/0.png`,
    loadingBackground: 'Graphics/4_SongLoading/Bg.png',
    loadingChara: 'Graphics/4_SongLoading/Chara.png',
    loadingPlate: 'Graphics/4_SongLoading/Plate.png',
    loadingBackgroundWait: 'Graphics/4_SongLoading/Bg_Wait.png',
    loadingFade: 'Graphics/4_SongLoading/Fade.png',
    nameplate: 'Graphics/NamePlate.png',
    scoreRank: `${G}/ScoreRank.png`,
    comboBalloon: `${G}/11_Balloon/Combo_1P.png`,
    comboBalloonNumber: `${G}/11_Balloon/Number_Combo.png`,
    genreTemplate: `${G}/13_GENRE/Template.png`,
    genreDanSongs: `${G}/13_GENRE/Songs.png`,
    scoreAdd: `${G}/6_Taiko/Score_1P.png`,
    taikoBackground2P: `${G}/6_Taiko/2P_Background.png`,
    gaugeBase2P: `${G}/7_Gauge/2P_Base.png`,
    gaugeFill2P: `${G}/7_Gauge/2P.png`,
    comboBalloon2P: `${G}/11_Balloon/Combo_2P.png`,
    scoreAdd2P: `${G}/6_Taiko/Score_2P.png`,
    gogoSplash: `${G}/10_Effects/GoGoSplash.png`,
    danBackground: `${G}/17_DanC/Background.png`,
    danBase: `${G}/17_DanC/Base.png`,
    danBaseSmall: `${G}/17_DanC/Base_Small.png`,
    danGaugeNormal: `${G}/17_DanC/Gauge_Normal.png`,
    danGaugeReach: `${G}/17_DanC/Gauge_Reach.png`,
    danGaugeClear: `${G}/17_DanC/Gauge_Clear.png`,
    danGaugeFlush: `${G}/17_DanC/Gauge_Flush.png`,
    danGaugeLow: `${G}/17_DanC/Gauge_Low.png`,
    danGaugeBase: `${G}/17_DanC/Gauge_Base.png`,
    danFailed: `${G}/17_DanC/Failed.png`,
    danNumber: `${G}/17_DanC/Number.png`,
    danSmallNumber: `${G}/17_DanC/Small_Number.png`,
    danMiniNumber: `${G}/17_DanC/MiniNumber.png`,
    danExamType: `${G}/17_DanC/ExamType.png`,
    danExamRange: `${G}/17_DanC/ExamRange.png`,
    danExamCymbol: `${G}/17_DanC/ExamCymbol.png`,
    danScreen: `${G}/17_DanC/Screen.png`,
    danSmallBase: `${G}/17_DanC/SmallBase.png`,
    danSmallExamCymbol: `${G}/17_DanC/Small_ExamCymbol.png`,
    gaugeDanBase: `${G}/7_Gauge/1P_Dan_Base.png`,
    gaugeDan: `${G}/7_Gauge/1P_Dan.png`,
    gaugeDanClearBase: `${G}/7_Gauge/1P_Dan_Clear_Base.png`,
    gaugeDanClear: `${G}/7_Gauge/1P_Dan_Clear.png`,
    taikoDanBackground: `${G}/6_Taiko/Dan_Background.png`,
    danPlates: 'Graphics/3_DaniSelect/DanPlates.png',
    loadingBackgroundDan: 'Graphics/4_SongLoading/Bg_Dan.png',
  },
  sounds: {
    don: 'Sounds/Taiko/dong.ogg',
    ka: 'Sounds/Taiko/ka.ogg',
    // Alternatives separated by '|': TJAPlayer3/Nijiiro names first, then OpenTaiko's.
    endClear: 'Sounds/Clear.ogg',
    endFullCombo: 'Sounds/Full combo.ogg|Sounds/FullCombo.ogg',
    endDondaFullCombo: 'Sounds/Donda Full Combo.ogg|Sounds/AllPerfect.ogg',
    danSection: 'Sounds/Dan/Section.ogg|Sounds/Dan/Section.wav',
    danSectionFirst: 'Sounds/Dan/Section_First.wav|Sounds/Dan/Section_First.ogg',
  },
  layout: OPENTAIKO_LAYOUT,
  hitEffect: { dir: `${G}/10_Effects/Hit` },
  gaugeRainbow: { dir: `${G}/7_Gauge/Rainbow` },
  danRainbow: { dir: `${G}/17_DanC/Rainbow`, frameMs: 30 },
  mob: { dir: `${G}/3_Mob` },
  endAnim: { dir: `${G}/9_End` },
};

/**
 * OpenTaiko's built-in defaults (CSkin.cs), which are 1280x720 values. Older
 * TJAPlayer3-style skins without a GameConfig.ini only override some of these.
 */
export const OPENTAIKO_720_LAYOUT: SkinLayout = {
  noteSize: [130, 130],
  scrollField: [349, 192],
  pxPer4Beats: 960,
  seNotesOffset: [-2, 131],
  seNoteSize: [136, 30],
  lane: [333, 192],
  laneSub: [333, 326],
  judge: [364, 152],
  judgeMove: [0, 20],
  judgeRows: 5,
  notesAnime: true,
  taikoBackground: [0, 184],
  taikoFrame: [329, 136],
  taiko: [205, 206],
  combo: [267, 272],
  comboEx: [267, 274],
  comboEx4: [267, 269],
  comboPadding: [34, 34, 30],
  comboSize: [40, 48],
  comboText: [268, 298],
  courseSymbol: [-4, 232],
  score: [20, 226],
  scorePadding: 20,
  scoreSize: [24, 40],
  gauge: [492, 144],
  gaugeRect: [0, 0, 700, 44],
  gaugeClearText: [1038, 144],
  gaugeClearTextRect: [0, 44, 58, 24],
  gaugeClearTextClearRect: [58, 44, 58, 24],
  gaugeCells: 50,
  soul: [1184, 125],
  soulFire: [1112, 52],
  soulFireFrames: 8,
  flyingStart: [414, 260],
  flyingEnd: [1222, 164],
  flyingSine: 220,
  notesFlash: [180, 180, 16],
  hitExplosion: [284, 126],
  hitExplosionFrames: 7,
  gogoFire: [240, 71],
  gogoFireFrames: 7,
  balloon: [382, 115],
  balloonFrame: [382, 80],
  balloonNumber: [423, 187],
  balloonNumberSize: [63, 75],
  balloonNumberInterval: [55, 0],
  rollFrame: [218, -3],
  rollFrameFrames: 5,
  rollNumber: [313, 122],
  rollNumberScale: 1,
  balloonNumberScale: 0.879,
  balloonDigitInterval: 0,
  title: [1260, 42],
  titleMaxWidth: 660,
  titleFontSize: 36,
  subtitleFontSize: 20,
  bgUpHeight: 192,
  bgDownY: 360,
  loadingPlate: [640, 360],
  loadingTitle: [640, 280],
  loadingSubtitle: [640, 325],
  loadingTitleFontSize: 41,
  loadingTitleMaxWidth: 710,
  loadingTitleOutline: 0,
  loadingTitleLetterSpacing: 0,
  loadingSubtitleMaxWidth: 710,
  loadingSubtitleFontSize: 27,
  loadingCharaMove: [250, -80],
  loadingTitleColor: '#ffffff',
  loadingTitleStroke: '#000000',
  loadingSubtitleColor: '#000000',
  loadingSubtitleStroke: '',
  scoreRank: [87, 98],
  comboBalloon: [253, -11],
  comboBalloonNumber: [257, 54],
  comboBalloonNumberEx: [257, 54],
  comboBalloonNumberSize: [53, 62],
  comboBalloonNumberInterval: [45, 0],
  comboBalloonText: [440, 85],
  comboBalloonTextEx: [440, 85],
  comboBalloonTextRect: [0, 124, 100, 30],
  comboBalloonStyle: 'opentaiko',
  comboBalloonGroupCenterX: 166,
  comboBalloonDigitTop: 63,
  comboBalloonLabelTop: 97,
  comboBalloonSpacing: [43, 36],
  comboBalloonSqueeze: 0.85,
  genre: [1015, 70],
  genreFontSize: 16,
  nameplate: [-5, 297],
  gogoSplash: {
    frame: [230, 460, 31],
    frameMs: 15,
    x: [80, 300, 520, 760, 980, 1160],
    y: [740, 730, 720, 720, 730, 740],
    rotate: true,
  },
  nameplateScale: 1,
  nameplateOutline: true,
  scoreAdd: [20, 186],
  loadingTransition: 'curtain',
  loadingTitleNoSubtitleOffset: 15,
};

/**
 * Maps OpenTaiko GameConfig.ini keys (1P value = first element) onto layout
 * fields, so a custom OpenTaiko skin folder's positions are honoured.
 */
const INI_PAIRS: [keyof SkinLayout, string, string?][] = [
  ['scrollField', 'Game_ScrollField_X', 'Game_ScrollField_Y'],
  ['seNotesOffset', 'Game_SENotes_Offset_X', 'Game_SENotes_Offset_Y'],
  ['lane', 'Game_Lane_X', 'Game_Lane_Y'],
  ['laneSub', 'Game_Lane_Sub_X', 'Game_Lane_Sub_Y'],
  ['judge', 'Game_Judge_X', 'Game_Judge_Y'],
  ['taikoBackground', 'Game_Taiko_Background_X', 'Game_Taiko_Background_Y'],
  ['taikoFrame', 'Game_Taiko_Frame_X', 'Game_Taiko_Frame_Y'],
  ['taiko', 'Game_Taiko_X', 'Game_Taiko_Y'],
  ['combo', 'Game_Taiko_Combo_X', 'Game_Taiko_Combo_Y'],
  ['comboEx', 'Game_Taiko_Combo_Ex_X', 'Game_Taiko_Combo_Ex_Y'],
  ['comboEx4', 'Game_Taiko_Combo_Ex4_X', 'Game_Taiko_Combo_Ex4_Y'],
  ['comboText', 'Game_Taiko_Combo_Text_X', 'Game_Taiko_Combo_Text_Y'],
  ['courseSymbol', 'Game_CourseSymbol_X', 'Game_CourseSymbol_Y'],
  ['score', 'Game_Score_X', 'Game_Score_Y'],
  ['gauge', 'Game_Gauge_X', 'Game_Gauge_Y'],
  ['gaugeClearText', 'Game_Gauge_ClearText_X', 'Game_Gauge_ClearText_Y'],
  ['soul', 'Gauge_Soul_X', 'Gauge_Soul_Y'],
  ['soulFire', 'Gauge_Soul_Fire_X', 'Gauge_Soul_Fire_Y'],
  ['flyingStart', 'Game_Effect_FlyingNotes_StartPoint_X', 'Game_Effect_FlyingNotes_StartPoint_Y'],
  ['flyingEnd', 'Game_Effect_FlyingNotes_EndPoint_X', 'Game_Effect_FlyingNotes_EndPoint_Y'],
  ['hitExplosion', 'Game_Effects_Hit_Explosion_X', 'Game_Effects_Hit_Explosion_Y'],
  ['gogoFire', 'Game_Effect_Fire_X', 'Game_Effect_Fire_Y'],
  ['balloon', 'Game_Balloon_Balloon_X', 'Game_Balloon_Balloon_Y'],
  ['balloonFrame', 'Game_Balloon_Balloon_Frame_X', 'Game_Balloon_Balloon_Frame_Y'],
  ['balloonNumber', 'Game_Balloon_Balloon_Number_X', 'Game_Balloon_Balloon_Number_Y'],
  ['rollFrame', 'Game_Balloon_Roll_Frame_X', 'Game_Balloon_Roll_Frame_Y'],
  ['rollNumber', 'Game_Balloon_Roll_Number_X', 'Game_Balloon_Roll_Number_Y'],
  ['loadingPlate', 'SongLoading_Plate_X', 'SongLoading_Plate_Y'],
  ['nameplate', 'Game_Taiko_NamePlate_X', 'Game_Taiko_NamePlate_Y'],
  ['scoreAdd', 'Game_Score_Add_X', 'Game_Score_Add_Y'],
  ['scoreRank', 'Game_ScoreRank_X', 'Game_ScoreRank_Y'],
  ['comboBalloon', 'Game_Balloon_Combo_X', 'Game_Balloon_Combo_Y'],
  ['comboBalloonNumber', 'Game_Balloon_Combo_Number_X', 'Game_Balloon_Combo_Number_Y'],
  ['comboBalloonNumberEx', 'Game_Balloon_Combo_Number_Ex_X', 'Game_Balloon_Combo_Number_Ex_Y'],
  ['comboBalloonText', 'Game_Balloon_Combo_Text_X', 'Game_Balloon_Combo_Text_Y'],
  ['comboBalloonTextEx', 'Game_Balloon_Combo_Text_Ex_X', 'Game_Balloon_Combo_Text_Ex_Y'],
  ['loadingTitle', 'SongLoading_Title_X', 'SongLoading_Title_Y'],
  ['loadingSubtitle', 'SongLoading_SubTitle_X', 'SongLoading_SubTitle_Y'],
];
const INI_VECTORS: [keyof SkinLayout, string][] = [
  ['noteSize', 'Game_Notes_Size'],
  ['seNoteSize', 'Game_SENote_Size'],
  ['judgeMove', 'Game_Judge_Move'],
  ['comboPadding', 'Game_Taiko_Combo_Padding'],
  ['comboSize', 'Game_Taiko_Combo_Size'],
  ['scoreSize', 'Game_Score_Size'],
  ['gaugeRect', 'Game_Gauge_Rect'],
  ['gaugeClearTextRect', 'Game_Gauge_ClearText_Rect'],
  ['gaugeClearTextClearRect', 'Game_Gauge_ClearText_Clear_Rect'],
  ['notesFlash', 'Game_Effect_NotesFlash'],
  ['balloonNumberSize', 'Game_Balloon_Number_Size'],
  ['balloonNumberInterval', 'Game_Balloon_Number_Interval'],
  ['loadingCharaMove', 'SongLoading_Chara_Move'],
  ['comboBalloonNumberSize', 'Game_Balloon_Combo_Number_Size'],
  ['comboBalloonNumberInterval', 'Game_Balloon_Combo_Number_Interval'],
  ['comboBalloonTextRect', 'Game_Balloon_Combo_Text_Rect'],
];

/** Parses an OpenTaiko DancerConfig.txt onto a base config. */
export function parseDancerConfig(text: string, base: Partial<DancerConfig> = {}): DancerConfig {
  const ini = parseIni(text);
  const list = (k: string) => nums(ini[k]);
  const count = list('Game_Dancer_Count')[0] ?? base.count ?? 1;
  const x = list('Game_Dancer_X');
  const y = list('Game_Dancer_Y');
  const motion = list('Game_Dancer_Motion');
  const gauge = list('Game_Dancer_Gauge');
  return {
    count,
    x: x.length ? x : (base.x ?? [960]),
    y: y.length ? y : (base.y ?? [770]),
    motion: motion.length ? motion : (base.motion ?? [0]),
    beat: list('Game_Dancer_Beat')[0] ?? base.beat ?? 8,
    gauge: gauge.length ? gauge : (base.gauge ?? [0]),
  };
}

export function parseIni(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/;.*$/, '').trim();
    const m = /^([^=\s]+)\s*=\s*(.*)$/.exec(line);
    if (m) out[m[1]] = m[2].trim();
  }
  return out;
}

const nums = (v: string | undefined) =>
  v === undefined ? [] : v.split(',').map((s) => parseFloat(s)).filter((n) => Number.isFinite(n));

/** Applies OpenTaiko SkinConfig.ini / GameConfig.ini values onto a layout. */
export function applyOpenTaikoIni(
  layout: SkinLayout,
  game: Record<string, string>,
  skin: Record<string, string> = {},
): { layout: SkinLayout; resolution?: [number, number] } {
  const l: SkinLayout = structuredClone(layout);
  const set = (k: keyof SkinLayout, v: unknown) => ((l as unknown as Record<string, unknown>)[k] = v);
  for (const [field, kx, ky] of INI_PAIRS) {
    const x = nums(game[kx])[0];
    const y = ky ? nums(game[ky])[0] : undefined;
    const cur = l[field] as [number, number];
    if (x !== undefined || y !== undefined) set(field, [x ?? cur[0], y ?? cur[1]]);
  }
  for (const [field, key] of INI_VECTORS) {
    const v = nums(game[key]);
    const cur = l[field] as number[];
    if (v.length >= cur.length) set(field, v.slice(0, cur.length));
  }
  // 2P lane position (second value of Game_Lane_Y).
  const laneY = nums(game.Game_Lane_Y);
  if (laneY.length >= 2 && laneY[1] > laneY[0]) l.lane2Dy = laneY[1] - laneY[0];
  const pad = nums(game.Game_Score_Padding)[0];
  if (pad !== undefined) l.scorePadding = pad;
  // OpenTaiko font sizes are in points.
  const pt = (k: string) => {
    const v = nums(game[k])[0];
    return v === undefined ? undefined : Math.round((v * 4) / 3);
  };
  l.loadingTitleFontSize = pt('SongLoading_Title_FontSize') ?? l.loadingTitleFontSize;
  l.loadingSubtitleFontSize = pt('SongLoading_SubTitle_FontSize') ?? l.loadingSubtitleFontSize;
  const gx = nums(game.Game_Genre_X)[0];
  const gy = nums(game.Game_Genre_Y)[0];
  if (gx !== undefined || gy !== undefined) l.genre = [gx ?? l.genre[0], gy ?? l.genre[1]];
  l.genreFontSize = pt('Game_GenreText_FontSize') ?? l.genreFontSize;
  // tja2vid extension: Nijiiro-style centred combo balloon
  const cbs = game.Game_Balloon_Combo_Style?.trim().toLowerCase();
  if (cbs === 'centered' || cbs === 'opentaiko') l.comboBalloonStyle = cbs;
  const rns = nums(game.Game_Balloon_Roll_Number_Scale)[0];
  if (rns !== undefined && rns > 0) l.rollNumberScale = rns;
  // tja2vid extension: separate digit spacing for the balloon counter
  const bdi = nums(game.Game_Balloon_Balloon_Number_Interval)[0];
  if (bdi !== undefined && bdi > 0) l.balloonDigitInterval = bdi;
  // tja2vid extension: arcade mob placement
  const mobS = nums(game.Game_Mob_Scale)[0];
  if (mobS !== undefined && mobS > 0) l.mobScale = mobS;
  const mobX = nums(game.Game_Mob_X);
  if (mobX.length) l.mobX = [mobX[0], mobX[1] ?? mobX[0]];
  const mobY = nums(game.Game_Mob_Y)[0];
  if (mobY !== undefined) l.mobY = mobY;
  const mobJ = nums(game.Game_Mob_Jump)[0];
  if (mobJ !== undefined) l.mobJump = mobJ;
  // Dan-i dojo panel (OpenTaiko Game_DanC_*)
  const dan: Partial<DanLayout> = { ...(l.dan ?? {}) };
  const xy = (v: number[]): [number, number] | undefined => (v.length >= 2 ? [v[0], v[1]] : undefined);
  const dx = nums(game.Game_DanC_X);
  const dy = nums(game.Game_DanC_Y);
  if (dx.length >= 2 && dy.length >= 2) {
    dan.gaugeExam = [dx[0], dy[0]];
    dan.panel = [dx[1], dy[1]];
  }
  const pairKeys: [keyof DanLayout, string][] = [
    ['size', 'Game_DanC_Size'],
    ['baseOffsetX', 'Game_DanC_Base_Offset_X'],
    ['baseOffsetY', 'Game_DanC_Base_Offset_Y'],
    ['smallBaseOffsetX', 'Game_DanC_SmallBase_Offset_X'],
    ['smallBaseOffsetY', 'Game_DanC_SmallBase_Offset_Y'],
    ['offset', 'Game_DanC_Offset'],
    ['numberSize', 'Game_DanC_Number_Size'],
    ['smallNumberSize', 'Game_DanC_Small_Number_Size'],
    ['miniNumberSize', 'Game_DanC_MiniNumber_Size'],
    ['numberOffset', 'Game_DanC_Number_Small_Number_Offset'],
    ['examTypeSize', 'Game_DanC_ExamType_Size'],
    ['examRangeSize', 'Game_DanC_ExamRange_Size'],
    ['examOffset', 'Game_DanC_Exam_Offset'],
    ['subtitle', 'Game_DanC_SubTitle'],
    ['plate', 'Game_DanC_Dan_Plate'],
    ['loadingPlate', 'SongLoading_DanPlate'],
  ];
  for (const [field, key] of pairKeys) {
    const v = xy(nums(game[key]));
    if (v) (dan as Record<string, unknown>)[field] = v;
  }
  const tX = nums(game.Game_DanC_Title_X);
  const tY = nums(game.Game_DanC_Title_Y);
  if (tX.length >= 2 && tY.length >= 2) dan.title = [[tX[0], tY[0]], [tX[1], tY[1]]];
  const numKeys: [keyof DanLayout, string][] = [
    ['padding', 'Game_DanC_Padding'],
    ['numberPadding', 'Game_DanC_Number_Padding'],
    ['numberSmallScale', 'Game_DanC_Number_Small_Scale'],
    ['numberSmallPadding', 'Game_DanC_Number_Small_Padding'],
    ['examNumberScale', 'Game_DanC_Exam_Number_Scale'],
    ['examRangePadding', 'Game_DanC_ExamRange_Padding'],
    ['titleMaxWidth', 'Game_DanC_Title_MaxWidth'],
    // tja2vid extensions
    ['rowPitch', 'Game_DanC_Row_Pitch'],
    ['conditionShift', 'Game_DanC_Condition_Shift'],
  ];
  for (const [field, key] of numKeys) {
    const v = nums(game[key])[0];
    if (v !== undefined) (dan as Record<string, unknown>)[field] = v;
  }
  const tps = pt('Game_DanC_Title_Size');
  if (tps) dan.titleSize = tps;
  const sps = pt('Game_DanC_SubTitle_Size');
  if (sps) dan.subtitleSize = sps;
  if (Object.keys(dan).length) l.dan = dan;
  const bns = nums(game.Game_Balloon_Balloon_Number_Scale)[0];
  if (bns !== undefined && bns > 0) l.balloonNumberScale = bns;
  // In-game title: Game_MusicName_X/Y is the top-right corner.
  l.titleFontSize = pt('Game_MusicName_FontSize') ?? l.titleFontSize;
  const mw = nums(game.Game_MusicName_MaxWidth)[0];
  if (mw !== undefined && mw > 0) l.titleMaxWidth = mw;
  const mx = nums(game.Game_MusicName_X)[0];
  const my = nums(game.Game_MusicName_Y)[0];
  if (mx !== undefined) l.title = [mx, l.title[1]];
  if (my !== undefined) l.title = [l.title[0], my + l.titleFontSize / 2];
  const color = (k: string) => {
    const v = game[k]?.trim();
    if (!v) return undefined;
    const m = /^#([0-9a-f]{2})([0-9a-f]{6})$/i.exec(v); // .NET #AARRGGBB
    if (m) return parseInt(m[1], 16) === 0 ? '' : `#${m[2]}${m[1]}`;
    return v;
  };
  l.loadingTitleColor = color('SongLoading_Title_ForeColor') ?? l.loadingTitleColor;
  l.loadingTitleStroke = color('SongLoading_Title_BackColor') ?? l.loadingTitleStroke;
  l.loadingSubtitleColor = color('SongLoading_SubTitle_ForeColor') ?? l.loadingSubtitleColor;
  l.loadingSubtitleStroke = color('SongLoading_SubTitle_BackColor') ?? l.loadingSubtitleStroke;
  // tja2vid extensions: nameplate scale / outline
  const nps = nums(game.Game_Taiko_NamePlate_Scale)[0];
  if (nps !== undefined && nps > 0) l.nameplateScale = nps;
  if (game.Game_Taiko_NamePlate_Outline !== undefined) l.nameplateOutline = /^(1|true)$/i.test(game.Game_Taiko_NamePlate_Outline.trim());
  const tmw = nums(game.SongLoading_Title_MaxSize)[0];
  if (tmw !== undefined && tmw > 0) l.loadingTitleMaxWidth = tmw;
  const smw = nums(game.SongLoading_SubTitle_MaxSize)[0];
  if (smw !== undefined && smw > 0) l.loadingSubtitleMaxWidth = smw;
  const gs = nums(game.Game_Effect_GoGoSplash);
  const gsx = nums(game.Game_Effect_GoGoSplash_X);
  const gsy = nums(game.Game_Effect_GoGoSplash_Y);
  const gst = nums(game.Game_Effect_GoGoSplash_Timer)[0];
  l.gogoSplash = {
    frame: gs.length >= 3 ? [gs[0], gs[1], gs[2]] : l.gogoSplash.frame,
    frameMs: gst ?? l.gogoSplash.frameMs,
    x: gsx.length ? gsx : l.gogoSplash.x,
    y: gsy.length ? gsy : l.gogoSplash.y,
    rotate: game.Game_Effect_GoGoSplash_Rotate !== undefined ? /^(1|true)$/i.test(game.Game_Effect_GoGoSplash_Rotate.trim()) : l.gogoSplash.rotate,
  };
  const tls = nums(game.SongLoading_Title_LetterSpacing)[0];
  if (tls !== undefined) l.loadingTitleLetterSpacing = tls;
  const lto = nums(game.SongLoading_Title_OutlineWidth)[0];
  if (lto !== undefined && lto >= 0) l.loadingTitleOutline = lto;
  const nso = nums(game.SongLoading_Title_NoSubtitle_Offset)[0];
  if (nso !== undefined) l.loadingTitleNoSubtitleOffset = nso;
  // tja2vid extension: SongLoading_Transition=fade|curtain
  const tr = game.SongLoading_Transition?.trim().toLowerCase();
  if (tr === 'fade' || tr === 'curtain') l.loadingTransition = tr;
  if (game.Game_Notes_Anime !== undefined) l.notesAnime = /^(1|true)$/i.test(game.Game_Notes_Anime.trim());
  const sine = nums(game.Game_Effect_FlyingNotes_Sine)[0];
  if (sine !== undefined) l.flyingSine = sine;

  const res = nums(skin.Resolution);
  const resolution = res.length >= 2 ? ([res[0], res[1]] as [number, number]) : undefined;
  const interval = nums(game.Game_Notes_Interval)[0];
  if (interval !== undefined) l.pxPer4Beats = (interval * (resolution?.[0] ?? 1920)) / 1280;
  return { layout: l, resolution };
}
