export const servers = {
  vidfast: "https://vidfast.vc",
};
export const servers = {
  vidfast: {
    name: "VidFast",
    movie: (id) => `https://vidfast.vc{id}`,
    tv: (id, season, episode) => `https://vidfast.vc{id}/${season}/${episode}`,
  },
};
export const servers = [
  {
    name: "Server 1 (VidFast)",
    movie: (id) => `https://vidfast.vc{id}`,
    tv: (id, season, episode) => `https://vidfast.vc{id}/${season}/${episode}`,
  },
  {
    name: "Server 2 (VidSrc)",
    movie: (id) => `https://vidsrc.to{id}`,
    tv: (id, season, episode) => `https://vidsrc.to{id}/${season}/${episode}`,
  },
  {
    name: "Server 3 (VidLink)",
    movie: (id) => `https://vidlink.pro{id}`,
    tv: (id, season, episode) => `https://vidlink.pro{id}/${season}/${episode}`,
  },
  {
    name: "Server 4 (SuperEmbed)",
    movie: (id) => `https://multiembed.mov{id}&tmdb=1`,
    tv: (id, season, episode) => `https://multiembed.mov{id}&tmdb=1&s=${season}&e=${episode}`,
  },
  {
    name: "Server 5 (2Embed)",
    movie: (id) => `https://2embed.cc{id}`,
    tv: (id, season, episode) => `https://2embed.cc{id}&s=${season}&e=${episode}`,
  },
];

