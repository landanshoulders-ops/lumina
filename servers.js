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

