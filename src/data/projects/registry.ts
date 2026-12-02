export const projects = [
  ['other', 'Other'],
  ['tigercat-simulator', 'Tigercat Simulator'],
  ['scotty', 'Scotty'],
  ['neon-flash', 'Neon Flash'],
  ['dreadarmilla', 'DreadArmilla'],
  ['neon-break', 'Neon Break'],
  ['dummy-insomnia', 'Dummy Insomnia'],
  ['toy-mania', 'Toy Mania'],
  ['traffic-jam', 'Traffic Jam'],
  ['yell-out-for-survival', 'Yell Out For Survival'],
] as const;

export type ProjectId = typeof projects[number][0];

export function projectNeighbors(id: ProjectId) {
  const index = projects.findIndex(([key]) => key === id);
  return {
    previous: projects[(index + projects.length - 1) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export function projectPath(id: ProjectId): `/${ProjectId}/` {
  return `/${id}/`;
}

export const scottyOfficial = 'https://www.scotty.game/';
export const bombermanRepository = 'https://github.com/IanW000/UbisoftNEXT2023';
