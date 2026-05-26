import { Component } from '@angular/core';
import { Book } from 'src/app/models/book';
import { BookService } from 'src/app/services/book.service';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent {
   books:Book[]=[];

    constructor(private bookservice:BookService){}


     ngOnInit():void{
        this.getBooks();
     }

    getBooks(){
      this.bookservice.getAllBooks().subscribe(data =>{
        this.books=data;
      });
    }

}
