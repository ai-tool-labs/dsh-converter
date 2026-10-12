/**
 * 文件扩展名 → 类别（image/vector/document/audio/video/3d/ebook/other）。
 * 纯数据，无任何运行时依赖。
 */
export interface FileTypeCategoryMap {
  [extension: string]: { group: string } | undefined;
}

export const fileTypeCategories: FileTypeCategoryMap = {
  "264": {
    group: "other",
  },
  "265": {
    group: "other",
  },
  "266": {
    group: "other",
  },
  "302": {
    group: "other",
  },
  "602": {
    group: "other",
  },
  "669": {
    group: "other",
  },
  "722": {
    group: "other",
  },
  svg: {
    group: "vector",
  },
  pdf: {
    group: "document",
  },
  eps: {
    group: "image",
  },
  ps: {
    group: "image",
  },
  wmf: {
    group: "vector",
  },
  emf: {
    group: "vector",
  },
  png: {
    group: "image",
  },
  jxl: {
    group: "other",
  },
  apng: {
    group: "other",
  },
  exr: {
    group: "other",
  },
  gif: {
    group: "image",
  },
  jpeg: {
    group: "image",
  },
  pam: {
    group: "other",
  },
  pfm: {
    group: "other",
  },
  pgm: {
    group: "other",
  },
  pgx: {
    group: "other",
  },
  ppm: {
    group: "image",
  },
  avif: {
    group: "image",
  },
  bif: {
    group: "other",
  },
  csv: {
    group: "spreadsheet",
  },
  fits: {
    group: "other",
  },
  "hdr.gz": {
    group: "other",
  },
  hdr: {
    group: "other",
  },
  heic: {
    group: "image",
  },
  heif: {
    group: "image",
  },
  "img.gz": {
    group: "other",
  },
  img: {
    group: "archive",
  },
  j2c: {
    group: "other",
  },
  j2k: {
    group: "other",
  },
  jp2: {
    group: "other",
  },
  jpx: {
    group: "other",
  },
  mat: {
    group: "other",
  },
  mrxs: {
    group: "other",
  },
  ndpi: {
    group: "other",
  },
  "nia.gz": {
    group: "other",
  },
  nia: {
    group: "other",
  },
  "nii.gz": {
    group: "other",
  },
  nii: {
    group: "other",
  },
  pic: {
    group: "other",
  },
  raw: {
    group: "image",
  },
  scn: {
    group: "other",
  },
  svs: {
    group: "other",
  },
  svslide: {
    group: "other",
  },
  szi: {
    group: "other",
  },
  tif: {
    group: "image",
  },
  tiff: {
    group: "image",
  },
  v: {
    group: "other",
  },
  vips: {
    group: "other",
  },
  vms: {
    group: "other",
  },
  vmu: {
    group: "other",
  },
  webp: {
    group: "image",
  },
  zip: {
    group: "archive",
  },
  avci: {
    group: "other",
  },
  avcs: {
    group: "other",
  },
  h264: {
    group: "other",
  },
  heics: {
    group: "other",
  },
  heifs: {
    group: "other",
  },
  hif: {
    group: "other",
  },
  mkv: {
    group: "video",
  },
  mp4: {
    group: "video",
  },
  tex: {
    group: "document",
  },
  latex: {
    group: "other",
  },
  azw4: {
    group: "ebook",
  },
  chm: {
    group: "ebook",
  },
  cbr: {
    group: "ebook",
  },
  cbz: {
    group: "ebook",
  },
  cbt: {
    group: "other",
  },
  cba: {
    group: "other",
  },
  cb7: {
    group: "other",
  },
  djvu: {
    group: "document",
  },
  docx: {
    group: "document",
  },
  epub: {
    group: "ebook",
  },
  fb2: {
    group: "ebook",
  },
  htlz: {
    group: "other",
  },
  html: {
    group: "document",
  },
  lit: {
    group: "ebook",
  },
  lrf: {
    group: "ebook",
  },
  mobi: {
    group: "ebook",
  },
  odt: {
    group: "document",
  },
  pdb: {
    group: "ebook",
  },
  pml: {
    group: "ebook",
  },
  rb: {
    group: "ebook",
  },
  rtf: {
    group: "document",
  },
  recipe: {
    group: "other",
  },
  snb: {
    group: "ebook",
  },
  tcr: {
    group: "ebook",
  },
  txt: {
    group: "document",
  },
  abw: {
    group: "document",
  },
  cwk: {
    group: "other",
  },
  doc: {
    group: "document",
  },
  docm: {
    group: "document",
  },
  dot: {
    group: "document",
  },
  dotx: {
    group: "document",
  },
  dotm: {
    group: "other",
  },
  fodt: {
    group: "other",
  },
  htm: {
    group: "ebook",
  },
  hwp: {
    group: "document",
  },
  mcw: {
    group: "other",
  },
  mw: {
    group: "other",
  },
  mwd: {
    group: "other",
  },
  lwp: {
    group: "document",
  },
  ott: {
    group: "other",
  },
  pages: {
    group: "document",
  },
  psw: {
    group: "other",
  },
  sdw: {
    group: "document",
  },
  stw: {
    group: "other",
  },
  sxw: {
    group: "other",
  },
  tab: {
    group: "other",
  },
  tsv: {
    group: "other",
  },
  wn: {
    group: "other",
  },
  wpd: {
    group: "document",
  },
  wps: {
    group: "document",
  },
  wpt: {
    group: "other",
  },
  wri: {
    group: "other",
  },
  xhtml: {
    group: "other",
  },
  xml: {
    group: "other",
  },
  zabw: {
    group: "document",
  },
  textile: {
    group: "other",
  },
  tikiwiki: {
    group: "other",
  },
  twiki: {
    group: "other",
  },
  typst: {
    group: "other",
  },
  vimwiki: {
    group: "other",
  },
  biblatex: {
    group: "other",
  },
  bibtex: {
    group: "other",
  },
  bits: {
    group: "other",
  },
  commonmark: {
    group: "other",
  },
  commonmark_x: {
    group: "other",
  },
  creole: {
    group: "other",
  },
  csljson: {
    group: "other",
  },
  djot: {
    group: "other",
  },
  docbook: {
    group: "other",
  },
  dokuwiki: {
    group: "other",
  },
  endnotexml: {
    group: "other",
  },
  gfm: {
    group: "other",
  },
  haddock: {
    group: "other",
  },
  ipynb: {
    group: "other",
  },
  jats: {
    group: "other",
  },
  jira: {
    group: "other",
  },
  json: {
    group: "other",
  },
  man: {
    group: "other",
  },
  markdown: {
    group: "other",
  },
  markdown_mmd: {
    group: "other",
  },
  markdown_phpextra: {
    group: "other",
  },
  markdown_strict: {
    group: "other",
  },
  mediawiki: {
    group: "other",
  },
  muse: {
    group: "other",
  },
  "pandoc native": {
    group: "other",
  },
  opml: {
    group: "other",
  },
  org: {
    group: "other",
  },
  ris: {
    group: "other",
  },
  rst: {
    group: "document",
  },
  t2t: {
    group: "other",
  },
  msg: {
    group: "other",
  },
  dvi: {
    group: "other",
  },
  xdv: {
    group: "other",
  },
  "3fr": {
    group: "image",
  },
  "3g2": {
    group: "video",
  },
  "3gp": {
    group: "video",
  },
  aai: {
    group: "other",
  },
  ai: {
    group: "vector",
  },
  art: {
    group: "other",
  },
  arw: {
    group: "image",
  },
  avi: {
    group: "video",
  },
  avs: {
    group: "other",
  },
  bayer: {
    group: "other",
  },
  bayera: {
    group: "other",
  },
  bgr: {
    group: "other",
  },
  bgra: {
    group: "other",
  },
  bgro: {
    group: "other",
  },
  bmp: {
    group: "image",
  },
  bmp2: {
    group: "other",
  },
  bmp3: {
    group: "other",
  },
  cal: {
    group: "other",
  },
  cals: {
    group: "other",
  },
  canvas: {
    group: "other",
  },
  caption: {
    group: "other",
  },
  cin: {
    group: "other",
  },
  clip: {
    group: "other",
  },
  clipboard: {
    group: "other",
  },
  cmyk: {
    group: "other",
  },
  cmyka: {
    group: "other",
  },
  cr2: {
    group: "image",
  },
  cr3: {
    group: "image",
  },
  crw: {
    group: "image",
  },
  cube: {
    group: "other",
  },
  cur: {
    group: "other",
  },
  cut: {
    group: "other",
  },
  data: {
    group: "other",
  },
  dcm: {
    group: "other",
  },
  dcr: {
    group: "image",
  },
  dcraw: {
    group: "other",
  },
  dcx: {
    group: "other",
  },
  dds: {
    group: "other",
  },
  dfont: {
    group: "other",
  },
  dng: {
    group: "image",
  },
  dpx: {
    group: "other",
  },
  dxt1: {
    group: "other",
  },
  dxt5: {
    group: "other",
  },
  epdf: {
    group: "other",
  },
  epi: {
    group: "other",
  },
  epsf: {
    group: "other",
  },
  epsi: {
    group: "other",
  },
  ept: {
    group: "other",
  },
  ept2: {
    group: "other",
  },
  ept3: {
    group: "other",
  },
  erf: {
    group: "image",
  },
  farbfeld: {
    group: "other",
  },
  fax: {
    group: "other",
  },
  ff: {
    group: "other",
  },
  fff: {
    group: "other",
  },
  file: {
    group: "other",
  },
  fl32: {
    group: "other",
  },
  flif: {
    group: "other",
  },
  flv: {
    group: "video",
  },
  fractal: {
    group: "other",
  },
  ftp: {
    group: "other",
  },
  fts: {
    group: "other",
  },
  ftxt: {
    group: "other",
  },
  g3: {
    group: "other",
  },
  g4: {
    group: "other",
  },
  gif87: {
    group: "other",
  },
  gradient: {
    group: "other",
  },
  gray: {
    group: "other",
  },
  graya: {
    group: "other",
  },
  group4: {
    group: "other",
  },
  hald: {
    group: "other",
  },
  hrz: {
    group: "other",
  },
  http: {
    group: "other",
  },
  https: {
    group: "other",
  },
  icb: {
    group: "other",
  },
  ico: {
    group: "image",
  },
  icon: {
    group: "other",
  },
  iiq: {
    group: "other",
  },
  inline: {
    group: "other",
  },
  ipl: {
    group: "other",
  },
  jng: {
    group: "other",
  },
  jnx: {
    group: "other",
  },
  jpc: {
    group: "other",
  },
  jpe: {
    group: "other",
  },
  jpg: {
    group: "image",
  },
  jpm: {
    group: "other",
  },
  jps: {
    group: "other",
  },
  jpt: {
    group: "other",
  },
  k25: {
    group: "other",
  },
  kdc: {
    group: "other",
  },
  label: {
    group: "other",
  },
  m2v: {
    group: "other",
  },
  m4v: {
    group: "video",
  },
  mac: {
    group: "other",
  },
  map: {
    group: "other",
  },
  mask: {
    group: "other",
  },
  mdc: {
    group: "other",
  },
  mef: {
    group: "other",
  },
  miff: {
    group: "other",
  },
  mng: {
    group: "other",
  },
  mono: {
    group: "other",
  },
  mos: {
    group: "image",
  },
  mov: {
    group: "video",
  },
  mpc: {
    group: "other",
  },
  mpeg: {
    group: "video",
  },
  mpg: {
    group: "video",
  },
  mpo: {
    group: "other",
  },
  mrw: {
    group: "image",
  },
  msl: {
    group: "other",
  },
  msvg: {
    group: "other",
  },
  mtv: {
    group: "other",
  },
  mvg: {
    group: "other",
  },
  nef: {
    group: "image",
  },
  nrw: {
    group: "other",
  },
  null: {
    group: "other",
  },
  ora: {
    group: "other",
  },
  orf: {
    group: "image",
  },
  otb: {
    group: "other",
  },
  otf: {
    group: "font",
  },
  pal: {
    group: "other",
  },
  palm: {
    group: "other",
  },
  pango: {
    group: "other",
  },
  pattern: {
    group: "other",
  },
  pbm: {
    group: "other",
  },
  pcd: {
    group: "other",
  },
  pcds: {
    group: "other",
  },
  pcl: {
    group: "other",
  },
  pct: {
    group: "other",
  },
  pcx: {
    group: "other",
  },
  pdfa: {
    group: "other",
  },
  pef: {
    group: "image",
  },
  pes: {
    group: "other",
  },
  pfa: {
    group: "other",
  },
  pfb: {
    group: "other",
  },
  phm: {
    group: "other",
  },
  picon: {
    group: "other",
  },
  pict: {
    group: "other",
  },
  pix: {
    group: "other",
  },
  pjpeg: {
    group: "other",
  },
  plasma: {
    group: "other",
  },
  png00: {
    group: "other",
  },
  png24: {
    group: "other",
  },
  png32: {
    group: "other",
  },
  png48: {
    group: "other",
  },
  png64: {
    group: "other",
  },
  png8: {
    group: "other",
  },
  pnm: {
    group: "other",
  },
  pocketmod: {
    group: "other",
  },
  psb: {
    group: "other",
  },
  psd: {
    group: "image",
  },
  ptif: {
    group: "other",
  },
  pwp: {
    group: "other",
  },
  qoi: {
    group: "other",
  },
  radial: {
    group: "other",
  },
  raf: {
    group: "image",
  },
  ras: {
    group: "other",
  },
  rgb: {
    group: "other",
  },
  rgb565: {
    group: "other",
  },
  rgba: {
    group: "other",
  },
  rgbo: {
    group: "other",
  },
  rgf: {
    group: "other",
  },
  rla: {
    group: "other",
  },
  rle: {
    group: "other",
  },
  rmf: {
    group: "other",
  },
  rsvg: {
    group: "other",
  },
  rw2: {
    group: "image",
  },
  rwl: {
    group: "other",
  },
  scr: {
    group: "other",
  },
  screenshot: {
    group: "other",
  },
  sct: {
    group: "other",
  },
  sfw: {
    group: "other",
  },
  sgi: {
    group: "other",
  },
  six: {
    group: "other",
  },
  sixel: {
    group: "other",
  },
  sr2: {
    group: "other",
  },
  srf: {
    group: "other",
  },
  srw: {
    group: "other",
  },
  stegano: {
    group: "other",
  },
  sti: {
    group: "other",
  },
  strimg: {
    group: "other",
  },
  sun: {
    group: "other",
  },
  svgz: {
    group: "vector",
  },
  text: {
    group: "other",
  },
  tga: {
    group: "other",
  },
  tiff64: {
    group: "other",
  },
  tile: {
    group: "other",
  },
  tim: {
    group: "other",
  },
  tm2: {
    group: "other",
  },
  ttc: {
    group: "other",
  },
  ttf: {
    group: "font",
  },
  uyvy: {
    group: "other",
  },
  vda: {
    group: "other",
  },
  vicar: {
    group: "other",
  },
  vid: {
    group: "other",
  },
  viff: {
    group: "other",
  },
  vst: {
    group: "other",
  },
  wbmp: {
    group: "other",
  },
  webm: {
    group: "video",
  },
  wmv: {
    group: "video",
  },
  wpg: {
    group: "other",
  },
  x3f: {
    group: "image",
  },
  xbm: {
    group: "other",
  },
  xc: {
    group: "other",
  },
  xcf: {
    group: "image",
  },
  xpm: {
    group: "other",
  },
  xps: {
    group: "image",
  },
  xv: {
    group: "other",
  },
  ycbcr: {
    group: "other",
  },
  ycbcra: {
    group: "other",
  },
  yuv: {
    group: "other",
  },
  "8bim": {
    group: "other",
  },
  "8bimtext": {
    group: "other",
  },
  "8bimwtext": {
    group: "other",
  },
  app1: {
    group: "other",
  },
  app1jpeg: {
    group: "other",
  },
  b: {
    group: "other",
  },
  bie: {
    group: "other",
  },
  bigtiff: {
    group: "other",
  },
  c: {
    group: "other",
  },
  exif: {
    group: "other",
  },
  g: {
    group: "other",
  },
  icc: {
    group: "other",
  },
  icm: {
    group: "other",
  },
  identity: {
    group: "other",
  },
  image: {
    group: "other",
  },
  iptc: {
    group: "other",
  },
  iptctext: {
    group: "other",
  },
  iptcwtext: {
    group: "other",
  },
  jbg: {
    group: "other",
  },
  jbig: {
    group: "other",
  },
  k: {
    group: "other",
  },
  m: {
    group: "other",
  },
  o: {
    group: "other",
  },
  p7: {
    group: "other",
  },
  r: {
    group: "other",
  },
  topol: {
    group: "other",
  },
  xmp: {
    group: "other",
  },
  xwd: {
    group: "other",
  },
  y: {
    group: "other",
  },
  "3d": {
    group: "other",
  },
  "3ds": {
    group: "other",
  },
  "3mf": {
    group: "other",
  },
  ac: {
    group: "other",
  },
  ac3d: {
    group: "other",
  },
  acc: {
    group: "other",
  },
  amf: {
    group: "other",
  },
  amj: {
    group: "other",
  },
  ase: {
    group: "other",
  },
  ask: {
    group: "other",
  },
  assbin: {
    group: "other",
  },
  b3d: {
    group: "other",
  },
  blend: {
    group: "other",
  },
  bsp: {
    group: "other",
  },
  bvh: {
    group: "other",
  },
  cob: {
    group: "other",
  },
  csm: {
    group: "other",
  },
  dae: {
    group: "other",
  },
  dxf: {
    group: "cad",
  },
  enff: {
    group: "other",
  },
  fbx: {
    group: "other",
  },
  glb: {
    group: "other",
  },
  gltf: {
    group: "other",
  },
  hmb: {
    group: "other",
  },
  hmp: {
    group: "other",
  },
  ifc: {
    group: "other",
  },
  ifczip: {
    group: "other",
  },
  iqm: {
    group: "other",
  },
  irr: {
    group: "other",
  },
  irrmesh: {
    group: "other",
  },
  lwo: {
    group: "other",
  },
  lws: {
    group: "other",
  },
  lxo: {
    group: "other",
  },
  m3d: {
    group: "other",
  },
  md2: {
    group: "other",
  },
  md3: {
    group: "other",
  },
  md5anim: {
    group: "other",
  },
  md5camera: {
    group: "other",
  },
  md5mesh: {
    group: "other",
  },
  mdl: {
    group: "other",
  },
  "mesh.xml": {
    group: "other",
  },
  mesh: {
    group: "other",
  },
  mot: {
    group: "other",
  },
  ms3d: {
    group: "other",
  },
  ndo: {
    group: "other",
  },
  nff: {
    group: "other",
  },
  obj: {
    group: "other",
  },
  off: {
    group: "other",
  },
  ogex: {
    group: "other",
  },
  pk3: {
    group: "other",
  },
  ply: {
    group: "other",
  },
  pmx: {
    group: "other",
  },
  prj: {
    group: "other",
  },
  q3o: {
    group: "other",
  },
  q3s: {
    group: "other",
  },
  sib: {
    group: "other",
  },
  smd: {
    group: "other",
  },
  step: {
    group: "other",
  },
  stl: {
    group: "other",
  },
  stp: {
    group: "other",
  },
  ter: {
    group: "other",
  },
  uc: {
    group: "other",
  },
  usd: {
    group: "other",
  },
  usda: {
    group: "other",
  },
  usdc: {
    group: "other",
  },
  usdz: {
    group: "other",
  },
  vta: {
    group: "other",
  },
  x: {
    group: "other",
  },
  x3d: {
    group: "other",
  },
  x3db: {
    group: "other",
  },
  xgl: {
    group: "other",
  },
  zae: {
    group: "other",
  },
  zgl: {
    group: "other",
  },
  "3dostr": {
    group: "other",
  },
  "4xm": {
    group: "other",
  },
  aa: {
    group: "other",
  },
  aa3: {
    group: "other",
  },
  aac: {
    group: "audio",
  },
  aax: {
    group: "other",
  },
  ac3: {
    group: "audio",
  },
  ac4: {
    group: "other",
  },
  ace: {
    group: "archive",
  },
  acm: {
    group: "other",
  },
  act: {
    group: "other",
  },
  adf: {
    group: "other",
  },
  adp: {
    group: "other",
  },
  ads: {
    group: "other",
  },
  adx: {
    group: "other",
  },
  aea: {
    group: "other",
  },
  afc: {
    group: "other",
  },
  aiff: {
    group: "audio",
  },
  aix: {
    group: "other",
  },
  al: {
    group: "other",
  },
  alaw: {
    group: "other",
  },
  alias_pix: {
    group: "other",
  },
  alp: {
    group: "other",
  },
  alsa: {
    group: "other",
  },
  amr: {
    group: "audio",
  },
  amrnb: {
    group: "other",
  },
  amrwb: {
    group: "other",
  },
  ams: {
    group: "other",
  },
  anm: {
    group: "other",
  },
  ans: {
    group: "other",
  },
  apc: {
    group: "other",
  },
  ape: {
    group: "other",
  },
  apl: {
    group: "other",
  },
  apm: {
    group: "other",
  },
  aptx: {
    group: "other",
  },
  aptxhd: {
    group: "other",
  },
  aqt: {
    group: "other",
  },
  aqtitle: {
    group: "other",
  },
  argo_asf: {
    group: "other",
  },
  argo_brp: {
    group: "other",
  },
  asc: {
    group: "other",
  },
  asf: {
    group: "other",
  },
  asf_o: {
    group: "other",
  },
  ass: {
    group: "other",
  },
  ast: {
    group: "other",
  },
  au: {
    group: "audio",
  },
  av1: {
    group: "other",
  },
  avc: {
    group: "other",
  },
  avr: {
    group: "other",
  },
  avs2: {
    group: "other",
  },
  avs3: {
    group: "other",
  },
  awb: {
    group: "other",
  },
  bcstm: {
    group: "other",
  },
  bethsoftvid: {
    group: "other",
  },
  bfi: {
    group: "other",
  },
  bfstm: {
    group: "other",
  },
  bin: {
    group: "other",
  },
  bink: {
    group: "other",
  },
  binka: {
    group: "other",
  },
  bit: {
    group: "other",
  },
  bitpacked: {
    group: "other",
  },
  bmv: {
    group: "other",
  },
  bonk: {
    group: "other",
  },
  boa: {
    group: "other",
  },
  brender_pix: {
    group: "other",
  },
  brstm: {
    group: "other",
  },
  c2: {
    group: "other",
  },
  c93: {
    group: "other",
  },
  caf: {
    group: "audio",
  },
  cavsvideo: {
    group: "other",
  },
  cdata: {
    group: "other",
  },
  cdg: {
    group: "other",
  },
  cdxl: {
    group: "other",
  },
  cgi: {
    group: "other",
  },
  cif: {
    group: "other",
  },
  cine: {
    group: "other",
  },
  codec2: {
    group: "other",
  },
  codec2raw: {
    group: "other",
  },
  concat: {
    group: "other",
  },
  cri: {
    group: "other",
  },
  dash: {
    group: "other",
  },
  dat: {
    group: "other",
  },
  daud: {
    group: "other",
  },
  dav: {
    group: "other",
  },
  dbm: {
    group: "other",
  },
  dcstr: {
    group: "other",
  },
  derf: {
    group: "other",
  },
  dfpwm: {
    group: "other",
  },
  dfa: {
    group: "other",
  },
  dhav: {
    group: "other",
  },
  dif: {
    group: "other",
  },
  digi: {
    group: "other",
  },
  dirac: {
    group: "other",
  },
  diz: {
    group: "other",
  },
  dmf: {
    group: "other",
  },
  dnxhd: {
    group: "other",
  },
  dpx_pipe: {
    group: "other",
  },
  dsf: {
    group: "other",
  },
  dsicin: {
    group: "other",
  },
  dsm: {
    group: "other",
  },
  dss: {
    group: "audio",
  },
  dtk: {
    group: "other",
  },
  dtm: {
    group: "other",
  },
  dts: {
    group: "other",
  },
  dtshd: {
    group: "other",
  },
  dv: {
    group: "video",
  },
  dvbsub: {
    group: "other",
  },
  dvbtxt: {
    group: "other",
  },
  dxa: {
    group: "other",
  },
  ea: {
    group: "other",
  },
  eac3: {
    group: "other",
  },
  ea_cdata: {
    group: "other",
  },
  epaf: {
    group: "other",
  },
  exr_pipe: {
    group: "other",
  },
  f32be: {
    group: "other",
  },
  f32le: {
    group: "other",
  },
  ec3: {
    group: "other",
  },
  evc: {
    group: "other",
  },
  f4v: {
    group: "other",
  },
  f64be: {
    group: "other",
  },
  f64le: {
    group: "other",
  },
  fap: {
    group: "other",
  },
  far: {
    group: "other",
  },
  fbdev: {
    group: "other",
  },
  ffmetadata: {
    group: "other",
  },
  filmstrip: {
    group: "other",
  },
  film_cpk: {
    group: "other",
  },
  flac: {
    group: "audio",
  },
  flic: {
    group: "other",
  },
  flm: {
    group: "other",
  },
  frm: {
    group: "other",
  },
  fsb: {
    group: "other",
  },
  fwse: {
    group: "other",
  },
  g722: {
    group: "other",
  },
  g723_1: {
    group: "other",
  },
  g726: {
    group: "other",
  },
  g726le: {
    group: "other",
  },
  g729: {
    group: "other",
  },
  gdm: {
    group: "other",
  },
  gdv: {
    group: "other",
  },
  genh: {
    group: "other",
  },
  gsm: {
    group: "other",
  },
  gxf: {
    group: "other",
  },
  h261: {
    group: "other",
  },
  h263: {
    group: "other",
  },
  h265: {
    group: "other",
  },
  h266: {
    group: "other",
  },
  h26l: {
    group: "other",
  },
  hca: {
    group: "other",
  },
  hcom: {
    group: "other",
  },
  hevc: {
    group: "other",
  },
  hls: {
    group: "other",
  },
  hnm: {
    group: "other",
  },
  ice: {
    group: "other",
  },
  idcin: {
    group: "other",
  },
  idf: {
    group: "other",
  },
  idx: {
    group: "other",
  },
  iec61883: {
    group: "other",
  },
  iff: {
    group: "other",
  },
  ifv: {
    group: "other",
  },
  ilbc: {
    group: "other",
  },
  image2: {
    group: "other",
  },
  imf: {
    group: "other",
  },
  imx: {
    group: "other",
  },
  ingenient: {
    group: "other",
  },
  ipmovie: {
    group: "other",
  },
  ipu: {
    group: "other",
  },
  ircam: {
    group: "other",
  },
  ism: {
    group: "other",
  },
  isma: {
    group: "other",
  },
  ismv: {
    group: "other",
  },
  iss: {
    group: "other",
  },
  it: {
    group: "other",
  },
  iv8: {
    group: "other",
  },
  ivf: {
    group: "other",
  },
  ivr: {
    group: "other",
  },
  j2b: {
    group: "other",
  },
  jack: {
    group: "other",
  },
  jacosub: {
    group: "other",
  },
  jv: {
    group: "other",
  },
  jpegls: {
    group: "other",
  },
  kmsgrab: {
    group: "other",
  },
  kux: {
    group: "other",
  },
  kvag: {
    group: "other",
  },
  lavfi: {
    group: "other",
  },
  laf: {
    group: "other",
  },
  lmlm4: {
    group: "other",
  },
  loas: {
    group: "other",
  },
  lrc: {
    group: "other",
  },
  luodat: {
    group: "other",
  },
  lvf: {
    group: "other",
  },
  lxf: {
    group: "other",
  },
  m15: {
    group: "other",
  },
  m2a: {
    group: "other",
  },
  m4a: {
    group: "audio",
  },
  m4b: {
    group: "audio",
  },
  mca: {
    group: "other",
  },
  mcc: {
    group: "other",
  },
  med: {
    group: "other",
  },
  microdvd: {
    group: "other",
  },
  mj2: {
    group: "other",
  },
  mjpeg: {
    group: "other",
  },
  mjpg: {
    group: "other",
  },
  mk3d: {
    group: "other",
  },
  mka: {
    group: "other",
  },
  mks: {
    group: "other",
  },
  mlp: {
    group: "other",
  },
  mlv: {
    group: "other",
  },
  mm: {
    group: "other",
  },
  mmcmp: {
    group: "other",
  },
  mmf: {
    group: "other",
  },
  mms: {
    group: "other",
  },
  mo3: {
    group: "other",
  },
  mod: {
    group: "video",
  },
  mods: {
    group: "other",
  },
  moflex: {
    group: "other",
  },
  mp2: {
    group: "other",
  },
  mp3: {
    group: "audio",
  },
  mpa: {
    group: "other",
  },
  mpc8: {
    group: "other",
  },
  mpjpeg: {
    group: "other",
  },
  mpl2: {
    group: "other",
  },
  mpsub: {
    group: "other",
  },
  mptm: {
    group: "other",
  },
  msbc: {
    group: "other",
  },
  msf: {
    group: "other",
  },
  msnwctcp: {
    group: "other",
  },
  msp: {
    group: "other",
  },
  mt2: {
    group: "other",
  },
  mtaf: {
    group: "other",
  },
  mtm: {
    group: "other",
  },
  mulaw: {
    group: "other",
  },
  musx: {
    group: "other",
  },
  mv: {
    group: "other",
  },
  mvi: {
    group: "other",
  },
  mxf: {
    group: "video",
  },
  mxg: {
    group: "other",
  },
  nc: {
    group: "other",
  },
  nfo: {
    group: "other",
  },
  nist: {
    group: "other",
  },
  nistsphere: {
    group: "other",
  },
  nsp: {
    group: "other",
  },
  nst: {
    group: "other",
  },
  nsv: {
    group: "other",
  },
  nut: {
    group: "other",
  },
  nuv: {
    group: "other",
  },
  obu: {
    group: "other",
  },
  ogg: {
    group: "video",
  },
  okt: {
    group: "other",
  },
  oma: {
    group: "other",
  },
  omg: {
    group: "other",
  },
  opus: {
    group: "other",
  },
  openal: {
    group: "other",
  },
  oss: {
    group: "other",
  },
  osq: {
    group: "other",
  },
  paf: {
    group: "other",
  },
  pdv: {
    group: "other",
  },
  pgmyuv: {
    group: "other",
  },
  photocd: {
    group: "other",
  },
  pictor: {
    group: "other",
  },
  pjs: {
    group: "other",
  },
  plm: {
    group: "other",
  },
  pmp: {
    group: "other",
  },
  pp: {
    group: "other",
  },
  psm: {
    group: "other",
  },
  psp: {
    group: "other",
  },
  psxstr: {
    group: "other",
  },
  pt36: {
    group: "other",
  },
  ptm: {
    group: "other",
  },
  pulse: {
    group: "other",
  },
  pva: {
    group: "other",
  },
  pvf: {
    group: "other",
  },
  qcif: {
    group: "other",
  },
  qcp: {
    group: "other",
  },
  qdraw: {
    group: "other",
  },
  r3d: {
    group: "other",
  },
  rawvideo: {
    group: "other",
  },
  rco: {
    group: "other",
  },
  rcv: {
    group: "other",
  },
  realtext: {
    group: "other",
  },
  redspark: {
    group: "other",
  },
  rl2: {
    group: "other",
  },
  rm: {
    group: "video",
  },
  roq: {
    group: "other",
  },
  rpl: {
    group: "other",
  },
  rka: {
    group: "other",
  },
  rsd: {
    group: "other",
  },
  rso: {
    group: "other",
  },
  rt: {
    group: "other",
  },
  rtp: {
    group: "other",
  },
  rtsp: {
    group: "other",
  },
  s16be: {
    group: "other",
  },
  s16le: {
    group: "other",
  },
  s24be: {
    group: "other",
  },
  s24le: {
    group: "other",
  },
  s32be: {
    group: "other",
  },
  s32le: {
    group: "other",
  },
  s337m: {
    group: "other",
  },
  s3m: {
    group: "other",
  },
  s8: {
    group: "other",
  },
  sami: {
    group: "other",
  },
  sap: {
    group: "other",
  },
  sb: {
    group: "other",
  },
  sbc: {
    group: "other",
  },
  sbg: {
    group: "other",
  },
  scc: {
    group: "other",
  },
  sdns: {
    group: "other",
  },
  sdp: {
    group: "other",
  },
  sdr2: {
    group: "other",
  },
  sds: {
    group: "other",
  },
  sdx: {
    group: "other",
  },
  ser: {
    group: "other",
  },
  sf: {
    group: "other",
  },
  sfx: {
    group: "other",
  },
  sfx2: {
    group: "other",
  },
  sga: {
    group: "other",
  },
  shn: {
    group: "other",
  },
  siff: {
    group: "other",
  },
  sln: {
    group: "other",
  },
  smi: {
    group: "other",
  },
  smjpeg: {
    group: "other",
  },
  smk: {
    group: "other",
  },
  smush: {
    group: "other",
  },
  sndio: {
    group: "other",
  },
  sol: {
    group: "other",
  },
  son: {
    group: "other",
  },
  sox: {
    group: "other",
  },
  spdif: {
    group: "other",
  },
  sph: {
    group: "other",
  },
  srt: {
    group: "other",
  },
  ss2: {
    group: "other",
  },
  ssa: {
    group: "other",
  },
  st26: {
    group: "other",
  },
  stk: {
    group: "other",
  },
  stm: {
    group: "other",
  },
  str: {
    group: "other",
  },
  sub: {
    group: "other",
  },
  sup: {
    group: "other",
  },
  svag: {
    group: "other",
  },
  sw: {
    group: "other",
  },
  swf: {
    group: "video",
  },
  tak: {
    group: "other",
  },
  tco: {
    group: "other",
  },
  tedcaptions: {
    group: "other",
  },
  thd: {
    group: "other",
  },
  thp: {
    group: "other",
  },
  tiertexseq: {
    group: "other",
  },
  tmv: {
    group: "other",
  },
  truehd: {
    group: "other",
  },
  tta: {
    group: "other",
  },
  tty: {
    group: "other",
  },
  txd: {
    group: "other",
  },
  ty: {
    group: "other",
  },
  "ty+": {
    group: "other",
  },
  u16be: {
    group: "other",
  },
  u16le: {
    group: "other",
  },
  u24be: {
    group: "other",
  },
  u24le: {
    group: "other",
  },
  u32be: {
    group: "other",
  },
  u32le: {
    group: "other",
  },
  u8: {
    group: "other",
  },
  ub: {
    group: "other",
  },
  ul: {
    group: "other",
  },
  ult: {
    group: "other",
  },
  umx: {
    group: "other",
  },
  usm: {
    group: "other",
  },
  uw: {
    group: "other",
  },
  v210: {
    group: "other",
  },
  v210x: {
    group: "other",
  },
  vag: {
    group: "other",
  },
  vb: {
    group: "other",
  },
  vc1: {
    group: "other",
  },
  vc1test: {
    group: "other",
  },
  vidc: {
    group: "other",
  },
  video4linux2: {
    group: "other",
  },
  viv: {
    group: "other",
  },
  vividas: {
    group: "other",
  },
  vivo: {
    group: "other",
  },
  vmd: {
    group: "other",
  },
  vobsub: {
    group: "other",
  },
  voc: {
    group: "audio",
  },
  vpk: {
    group: "other",
  },
  vplayer: {
    group: "other",
  },
  vqe: {
    group: "other",
  },
  vqf: {
    group: "other",
  },
  vql: {
    group: "other",
  },
  vt: {
    group: "other",
  },
  vtt: {
    group: "other",
  },
  vvc: {
    group: "other",
  },
  w64: {
    group: "other",
  },
  wa: {
    group: "other",
  },
  wav: {
    group: "audio",
  },
  way: {
    group: "other",
  },
  wc3movie: {
    group: "other",
  },
  webvtt: {
    group: "other",
  },
  wow: {
    group: "other",
  },
  wsaud: {
    group: "other",
  },
  wsd: {
    group: "other",
  },
  wsvqa: {
    group: "other",
  },
  wtv: {
    group: "video",
  },
  wv: {
    group: "other",
  },
  wve: {
    group: "other",
  },
  x11grab: {
    group: "other",
  },
  xa: {
    group: "other",
  },
  xbin: {
    group: "other",
  },
  xl: {
    group: "other",
  },
  xm: {
    group: "other",
  },
  xmd: {
    group: "other",
  },
  xmv: {
    group: "other",
  },
  xpk: {
    group: "other",
  },
  xvag: {
    group: "other",
  },
  xwma: {
    group: "other",
  },
  y4m: {
    group: "other",
  },
  yop: {
    group: "other",
  },
  yuv10: {
    group: "other",
  },
  fxg: {
    group: "other",
  },
  gpl: {
    group: "other",
  },
  hpgl: {
    group: "other",
  },
  odg: {
    group: "image",
  },
  pov: {
    group: "other",
  },
  sif: {
    group: "other",
  },
  dzi: {
    group: "other",
  },
  azw3: {
    group: "ebook",
  },
  htmlz: {
    group: "ebook",
  },
  "kepub.epub": {
    group: "other",
  },
  oeb: {
    group: "ebook",
  },
  txtz: {
    group: "ebook",
  },
  tei: {
    group: "other",
  },
  texinfo: {
    group: "other",
  },
  xwiki: {
    group: "other",
  },
  zimwiki: {
    group: "other",
  },
  asciidoc: {
    group: "other",
  },
  asciidoc_legacy: {
    group: "other",
  },
  asciidoctor: {
    group: "other",
  },
  beamer: {
    group: "other",
  },
  chunkedhtml: {
    group: "other",
  },
  context: {
    group: "other",
  },
  docbook4: {
    group: "other",
  },
  docbook5: {
    group: "other",
  },
  dzslides: {
    group: "other",
  },
  epub2: {
    group: "other",
  },
  epub3: {
    group: "other",
  },
  html4: {
    group: "other",
  },
  html5: {
    group: "other",
  },
  icml: {
    group: "other",
  },
  jats_archiving: {
    group: "other",
  },
  jats_articleauthoring: {
    group: "other",
  },
  jats_publishing: {
    group: "other",
  },
  markua: {
    group: "other",
  },
  ms: {
    group: "other",
  },
  opendocument: {
    group: "other",
  },
  plain: {
    group: "other",
  },
  pptx: {
    group: "presentation",
  },
  revealjs: {
    group: "other",
  },
  s5: {
    group: "other",
  },
  slideous: {
    group: "other",
  },
  slidy: {
    group: "other",
  },
  eml: {
    group: "archive",
  },
  ashlar: {
    group: "other",
  },
  brf: {
    group: "other",
  },
  cip: {
    group: "other",
  },
  eps2: {
    group: "other",
  },
  eps3: {
    group: "other",
  },
  histogram: {
    group: "other",
  },
  info: {
    group: "other",
  },
  isobrl: {
    group: "other",
  },
  isobrl6: {
    group: "other",
  },
  matte: {
    group: "other",
  },
  ps2: {
    group: "other",
  },
  ps3: {
    group: "other",
  },
  shtml: {
    group: "other",
  },
  sparse: {
    group: "other",
  },
  thumbnail: {
    group: "other",
  },
  ubrl: {
    group: "other",
  },
  ubrl6: {
    group: "other",
  },
  uil: {
    group: "other",
  },
  yaml: {
    group: "other",
  },
  preview: {
    group: "other",
  },
  assjson: {
    group: "other",
  },
  assxml: {
    group: "other",
  },
  collada: {
    group: "other",
  },
  fbxa: {
    group: "other",
  },
  glb2: {
    group: "other",
  },
  gltf2: {
    group: "other",
  },
  objnomtl: {
    group: "other",
  },
  pbrt: {
    group: "other",
  },
  plyb: {
    group: "other",
  },
  stlb: {
    group: "other",
  },
  a64: {
    group: "other",
  },
  adts: {
    group: "other",
  },
  aif: {
    group: "audio",
  },
  aifc: {
    group: "audio",
  },
  amv: {
    group: "other",
  },
  aud: {
    group: "other",
  },
  "av1.mkv": {
    group: "other",
  },
  "av1.mp4": {
    group: "other",
  },
  cavs: {
    group: "video",
  },
  chk: {
    group: "other",
  },
  cpk: {
    group: "other",
  },
  cvg: {
    group: "other",
  },
  dnxhr: {
    group: "other",
  },
  drc: {
    group: "other",
  },
  dvd: {
    group: "other",
  },
  ffmeta: {
    group: "other",
  },
  "h264.mkv": {
    group: "other",
  },
  "h264.mp4": {
    group: "other",
  },
  "h265.mkv": {
    group: "other",
  },
  "h265.mp4": {
    group: "other",
  },
  "h266.mkv": {
    group: "other",
  },
  im1: {
    group: "other",
  },
  im24: {
    group: "other",
  },
  im8: {
    group: "other",
  },
  jls: {
    group: "other",
  },
  js: {
    group: "other",
  },
  jss: {
    group: "other",
  },
  latm: {
    group: "other",
  },
  lbc: {
    group: "other",
  },
  ljpg: {
    group: "other",
  },
  m1v: {
    group: "other",
  },
  m2t: {
    group: "other",
  },
  m2ts: {
    group: "video",
  },
  m3u8: {
    group: "other",
  },
  mpd: {
    group: "other",
  },
  mts: {
    group: "video",
  },
  oga: {
    group: "audio",
  },
  ogv: {
    group: "other",
  },
  pcm: {
    group: "other",
  },
  ra: {
    group: "other",
  },
  rs: {
    group: "other",
  },
  spx: {
    group: "other",
  },
  sunras: {
    group: "other",
  },
  ts: {
    group: "video",
  },
  ttml: {
    group: "other",
  },
  tun: {
    group: "other",
  },
  vbn: {
    group: "other",
  },
  vc2: {
    group: "other",
  },
  vob: {
    group: "video",
  },
  wma: {
    group: "audio",
  },
  xface: {
    group: "other",
  },
  pdfpage: {
    group: "other",
  },
  postscript: {
    group: "other",
  },
  geojson: {
    group: "other",
  },
  gimppath: {
    group: "other",
  },
  xfig: {
    group: "other",
  },
  vcf: {
    group: "other",
  },
  md: {
    group: "other",
  },
};
