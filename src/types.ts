export type SupportType = 'fixed' | 'pinned' | 'roller' | 'free';

export interface Node {
  id: string;
  x: number;
  support: SupportType;
  settlement?: number; // mm or m
}

export interface Span {
  id: string;
  nodeI: string;
  nodeJ: string;
  length: number;
  E: number; // Modulus of Elasticity (GPa)
  I: number; // Moment of Inertia (m^4)
}

export type LoadType = 'point' | 'udl';

export interface Load {
  id: string;
  spanId: string;
  type: LoadType;
  magnitude: number; // kN or kN/m
  position?: number; // Distance from left node (for point load)
}

export interface AnalysisResults {
  displacements: Record<string, { v: number, theta: number }>;
  reactions: Record<string, { Fy: number, Mz: number }>;
  internalForces: {
    spanId: string;
    points: { x: number; V: number; M: number; v: number }[];
  }[];
}
