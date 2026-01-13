import express from 'express';
import {registerBook} from '../controller/registerBook.controller.js';
import {searchBook} from '../controller/SearchBook.controller.js';
import { searchAllBook } from '../controller/searchAllBook.controller.js';
import { deleteBook } from '../controller/deleteBook.controller.js';
import { updateBook } from '../controller/updateBook.controller.js';

const router=express.Router();

router.get('/',searchAllBook);
router.post('/register',registerBook);
router.get('/:id',searchBook);
router.delete('/:id',deleteBook);
router.put('/:id',updateBook);

export default router;