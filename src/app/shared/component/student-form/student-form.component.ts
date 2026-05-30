import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IStudent } from '../../models/std';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isInEditMode : boolean = false
EditStudent !: IStudent
@ViewChild('StdForm') StdForm !: NgForm
  constructor(private studentservice : StudentService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.stdpatchvalue()
  }
  
  onstdsubmit(){
    if(this.StdForm.valid){
      let stdobj : IStudent = {
        ...this.StdForm.value,stdId : Date.now().toString()
      }
      this.StdForm.reset()
      this.studentservice.onstudentadd(stdobj)
    }

  }

  stdpatchvalue(){
    this.studentservice.Editstudentsubj$.subscribe({
      next : data =>{
        this.EditStudent = data
        this.isInEditMode = true
        this.StdForm.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.StdForm.valid){
      let updatedobj : IStudent = {
        ...this.StdForm.value,stdId:this.EditStudent.stdId
      }
      this.StdForm.reset()
      this.isInEditMode =false
      this.studentservice.onstudentupdate(updatedobj)
      .subscribe({
        next : data =>  this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }
}
