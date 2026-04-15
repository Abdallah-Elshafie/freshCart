/* eslint-disable */
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

// declare module "next-auth" {
//   interface user {
//     id: string;
//     name: string;
//     email: string;
//     accessToken: string;
//   }
//   interface session {
//     user: {
//       name: string;
//       email: string;
//     };
//     expires: string;
//     id: string;
//   }
// }

declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    accessToken: string;
  }

  interface Session {
    id: string;
    accessToken: string;
    user: {
      name: string;
      email: string;
    };
  }
}
declare module "next-auth/jwt" {
  interface JWT {
    routeToken: string;
    id: string;
  }
}
