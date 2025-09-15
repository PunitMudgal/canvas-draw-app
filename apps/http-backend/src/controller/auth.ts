import { Request, Response } from "express";

// signup controller
export async function signup(req: Request, res: Response) {
  const { username, name, password } = req.body;
}

// signin controller
export async function signin(req: Request, res: Response) {
  const { username, password } = req.body;
}
