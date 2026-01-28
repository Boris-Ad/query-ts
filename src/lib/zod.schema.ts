import * as z from 'zod';
import { postsCategories } from '../types';

export const createPostSchema = z.object({
  category: z.enum(postsCategories),
  title: z.string().trim().min(2, { error: 'Не менее 2х символов!' }),
  text: z.string().trim().min(2, { error: 'Не менее 2х символов!' }),
  done: z.boolean().default(false).optional(),
  userId: z.string().trim().min(1),
  createAt: z.date().default(new Date()),
  updateAt: z.date().default(new Date())
});

export const updatePostSchema = z.object({
  category: z.enum(postsCategories),
  id: z.string().trim().min(1),
  title: z.string().trim().min(2, { error: 'Не менее 2х символов!' }).optional(),
  text: z.string().trim().min(2, { error: 'Не менее 2х символов!' }).optional(),
  done: z.boolean().optional(),
  updateAt: z.date()
});

export const deletePostSchema = z.string().trim().min(1)
