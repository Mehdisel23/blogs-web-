import { Component, OnInit } from '@angular/core';
import { Blog } from '../../../core/models/blog';
import { BlogService } from '../../../core/services/blog.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  blogs : Blog[]=[];
  loading = true;
  error: string = '';

  constructor(private blogService : BlogService  ){}

  ngOnInit(): void {
      this.blogService.getAllBlogs().subscribe({
        next:(data)=>{
          console.log("this is your data" ,data);
          this.blogs = data;
          this.loading = false ;

        },
         error: (err) => {
        this.error = 'Failed to load blogs';
        console.error(err);
        this.loading = false;
     }
    })
  }

}
