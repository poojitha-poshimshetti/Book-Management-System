import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl="https://sheetdb.io/api/v1/f3yqx51wm5o68 ";
    
  

  constructor(private http:HttpClient){}



getAllBooks(): Observable<Book[]> {
  return this.http.get<Book[]>(this.apiUrl);
}

getBookById(id:number): Observable<Book>{
  return this.http.get<Book>(`${this.apiUrl}/${id}`);
}

createBook(book:Book): Observable<Book>{
  return this.http.post<Book>(this.apiUrl,book);
}

updateBook(id:number,book:Book): Observable<Book>{
  return this.http.put<Book>(`${this.apiUrl}/${id}`,book);
}

deleteBook(id:number): Observable<any>{
   return this.http.delete<any>(`${this.apiUrl}/${id}`);
}
}

