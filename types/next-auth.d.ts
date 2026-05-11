import "next-auth";

declare module "next-auth" {
  interface User {
    clinicId?: string;
    role?: string;
  }

  interface Session {
    user?: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      clinicId: string;
      role: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    clinicId?: string;
    role?: string;
  }
}
