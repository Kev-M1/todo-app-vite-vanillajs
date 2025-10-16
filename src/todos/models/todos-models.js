import { v4 as uuidv4 } from 'uuid';

export class Todo {
  id;
  description;
  done;
  createdAt;

  constructor(description) {
    this.id = uuidv4();
    this.description = description;
    this.done = false;
    this.createdAt = new Date();
  }
}