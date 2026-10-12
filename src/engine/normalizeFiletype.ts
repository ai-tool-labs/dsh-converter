export const normalizeFiletype = (filetype: string): string => {
  const lowercaseFiletype = filetype.toLowerCase();

  switch (lowercaseFiletype) {
    case "jfif":
    case "jpg":
      return "jpeg";
    case "htm":
      return "html";
    case "tex":
      return "latex";
    case "md":
      return "markdown";
    case "unknown":
      return "m4a";
    default:
      return lowercaseFiletype;
  }
};

export const normalizeOutputFiletype = (filetype: string): string => {
  const lowercaseFiletype = filetype.toLowerCase();

  switch (lowercaseFiletype) {
    case "jpeg":
      return "jpg";
    case "latex":
      return "tex";
    case "markdown_phpextra":
    case "markdown_strict":
    case "markdown_mmd":
    case "markdown":
      return "md";
    // assimp 的格式 id 并非真实文件扩展名——映射到底层格式的规范扩展名，
    // 使输出文件能在第三方查看器中打开。格式 id 仍会传给
    // `assimp export -f<id>`，以保证生成正确的编码/变体。
    case "glb2":
      return "glb";
    case "gltf2":
      return "gltf";
    case "objnomtl":
      return "obj";
    case "stlb":
      return "stl";
    case "plyb":
      return "ply";
    case "fbxa":
      return "fbx";
    case "assjson":
      return "json";
    default:
      return lowercaseFiletype;
  }
};
