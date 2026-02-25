
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import flatpickr from 'flatpickr';
import { AfterViewInit } from '@angular/core';
import { ViewChild, ElementRef, HostListener } from '@angular/core';

@Component({
  selector: 'app-smart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './smart.html',
  styleUrl: './smart.css'
})
export class Smart implements AfterViewInit {
  @ViewChild('tableScroller') tableScroller!: ElementRef;
@ViewChild('dragThumb') dragThumb!: ElementRef;
@ViewChild('dragTrack') dragTrack!: ElementRef;
isDragging = false;
startX = 0;
startScroll = 0;

/* ================= DRAG START ================= */

startDrag(event: MouseEvent){

  event.preventDefault();

  this.isDragging = true;
  this.startX = event.clientX;
}
/* ================= DRAG MOVE ================= */

@HostListener('document:mousemove', ['$event'])
onMove(event: MouseEvent){

  if(!this.isDragging) return;

  const container = this.tableScroller.nativeElement;
  const thumb = this.dragThumb.nativeElement;
  const track = this.dragTrack.nativeElement;

  const rect = track.getBoundingClientRect();

  /* mouse position inside track */
  let pos = event.clientX - rect.left;

  /* keep inside track */
  pos = Math.max(0, Math.min(pos, rect.width));

  /* calculate scroll percentage */
  const percent = pos / rect.width;

  const maxScroll =
    container.scrollWidth - container.clientWidth;

  container.scrollLeft = percent * maxScroll;
}
/* ================= STOP DRAG ================= */

@HostListener('document:mouseup')
stopDrag(){
  this.isDragging = false;
}

/* ================= SYNC WHEN NORMAL SCROLL ================= */

updateThumb(){

 const container = this.tableScroller.nativeElement;
 const thumb = this.dragThumb.nativeElement;
 const track = this.dragTrack.nativeElement; // ✅ FIXED

 const maxScroll =
   container.scrollWidth - container.clientWidth;

 const maxLeft =
   track.offsetWidth - thumb.offsetWidth;

 const percent =
   container.scrollLeft / maxScroll;

 thumb.style.left = (percent * maxLeft) + 'px';
}
/* ================= INIT ================= */

Math = Math;

ngAfterViewInit(){

  flatpickr('#dateRange', {
    mode:'range',
    dateFormat:'d-m-Y',
    allowInput:false,
    appendTo: document.querySelector('#filterModal') as HTMLElement
  });

   this.tableScroller.nativeElement.addEventListener(
   'scroll',
   ()=>this.updateThumb()
 );

 this.updateThumb();
}
  /* ================= VIEW MODE ================= */
  viewMode: 'dashboard' | 'PENDING' | 'VALID' | 'CLOSED' = 'dashboard';

  /* ================= TAB SWITCH ================= */
  activeTab: 'SMART' | 'DM' = 'SMART';

  /* ================= DROPDOWN DATA ================= */

  leadTypes = ['Mason','Builder','Contractor','Owner'];

  products = ['stoneaggregate','bricks'];

  states = [
    'Andhra Pradesh',
    'Telangana',
    'Kerala',
    'Karnataka',
    'Tamil Nadu'
  ];

  CreatedBy= [
    'test_automation',
    'bunny_test',
    'sales_demo'
  ];

  leadStatuses = [
    'VALID',
    'INVALID',
    'AUTOVALID',
    'ONBOARD',
    'PENDING'
  ];

  /* ================= SEARCH FORM ================= */

  searchForm = {
    phone:'',
    leadType:'',
    product:'',
    state:'',
    CreatedBy:'',
    leadStatus:'',
    dateType:'Created Date'
  };

  /* ================= DATA ================= */

  /* ================= DATA ================= */

leads = [
  {
    name:'Sj',
    phone:'8341775170',
    state:'Telangana',
    district:'Rangareddy',
    type:'Builder',
    status:'PENDING',
    gmv:25000,
    createdBy:'test_automation',
    orderId:'',
    createdAt:'05-02-2026'
  },
  {
    name:'Sai',
    phone:'8341775174',
    state:'Telangana',
    district:'Adilabad',
    type:'Mason',
    status:'VALID',
    gmv:48000,
    orderId:'',
    createdBy:'bunny_test',
    createdAt:'06-02-2026'

  },
  {
    name:'Venkatesh',
    phone:'7995758674',
    state:'Andhra Pradesh',
    district:'Guntur',
    type:'Owner',
    status:'CLOSED',
    gmv:32000,
    orderId:'',
    createdBy:'test_automation',
    createdAt:'07-02-2026'
  },
  {
    name:'Kiran',
    phone:'9003094713',
    state:'Karnataka',
    district:'Bangalore',
    type:'Contractor',
    status:'VALID',
    gmv:55000,
    orderId:'',
    createdBy:'bunny_test',
    createdAt:'08-02-2026'
  },
  {
    name:'Ramesh',
    phone:'9123456780',
    state:'Tamil Nadu',
    district:'Chennai',
    type:'Builder',
    status:'PENDING',
    gmv:15000,
    orderId:'',
    createdBy:'test_automation',
    createdAt:'09-02-2026'
  },
  {
    name:'Mahesh',
    phone:'9876543210',
    state:'Kerala',
    district:'Kochi',
    type:'Mason',
    status:'VALID',
    gmv:27500,
    orderId:'',
    createdBy:'test_automation',
    createdAt:'10-02-2026'
  },
  {
    name:'Praveen',
    phone:'9012345678',
    state:'Telangana',
    district:'Warangal',
    type:'Owner',
    status:'CLOSED',
    gmv:60000,
    orderId:'',
     createdBy:'test_automation',
    createdAt:'11-02-2026'
  },
  {
    name:'Naresh',
    phone:'9988776655',
    state:'Andhra Pradesh',
    district:'Vijayawada',
    type:'Contractor',
    status:'PENDING',
    gmv:21000,
    orderId:'',
    createdBy:'test_automation',
    createdAt:'12-02-2026'
  },
  {
    name:'Srikanth',
    phone:'9090909090',
    state:'Telangana',
    district:'Hyderabad',
    type:'Builder',
    status:'VALID',
    gmv:45000,
    orderId:'',
    createdBy:'sales_demo',
    createdAt:'13-02-2026'
  },
  {
    name:'Ajay',
    phone:'9345678123',
    state:'Karnataka',
    district:'Mysore',
    type:'Mason',
    status:'CLOSED',
    gmv:38000,
    orderId:'',
    createdBy:'test_automation',
    createdAt:'14-02-2026'
  },{
  name:'Rahul',
  phone:'9123001111',
  state:'Telangana',
  district:'Karimnagar',
  type:'Builder',
  status:'PENDING',
  gmv:22000,
  orderId:'',
   createdBy:'sales_demo',
  createdAt:'15-02-2026'
},
{
  name:'Suresh',
  phone:'9123002222',
  state:'Andhra Pradesh',
  district:'Nellore',
  type:'Owner',
  status:'VALID',
  gmv:51000,
  orderId:'',
  createdBy:'bunny_test',
  createdAt:'16-02-2026'
},
{
  name:'Lokesh',
  phone:'9123003333',
  state:'Tamil Nadu',
  district:'Coimbatore',
  type:'Contractor',
  status:'CLOSED',
  gmv:34000,
  createdBy:'sales_demo',
  orderId:'',
  createdAt:'17-02-2026'
},
{
  name:'Harish',
  phone:'9123004444',
  state:'Karnataka',
  district:'Hubli',
  type:'Mason',
  status:'VALID',
  gmv:27000,
  orderId:'',
  createdBy:'bunny_test',
  createdAt:'18-02-2026'
},
{
  name:'Anil',
  phone:'9123005555',
  state:'Kerala',
  district:'Trivandrum',
  type:'Builder',
  status:'PENDING',
  gmv:19000,
  orderId:'',
  createdBy:'bunny_test',
  createdAt:'19-02-2026'
},
{
  name:'Deepak',
  phone:'9123006666',
  state:'Telangana',
  district:'Nizamabad',
  type:'Owner',
  status:'VALID',
  gmv:43000,
  createdBy:'sales_demo',
  orderId:'',
  createdAt:'20-02-2026'
},
{
  name:'Ravi',
  phone:'9123007777',
  state:'Andhra Pradesh',
  district:'Kurnool',
  type:'Contractor',
  status:'CLOSED',
  gmv:62000,
   createdBy:'sales_demo',
  orderId:'',
  createdAt:'21-02-2026'
},
{
  name:'Manoj',
  phone:'9123008888',
  state:'Tamil Nadu',
  district:'Madurai',
  type:'Mason',
  status:'PENDING',
  gmv:24000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'22-02-2026'
},
{
  name:'Arjun',
  phone:'9123009999',
  state:'Karnataka',
  district:'Mangalore',
  type:'Builder',
  status:'VALID',
  gmv:39000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'23-02-2026'
},
{
  name:'Vijay',
  phone:'9123010000',
  state:'Telangana',
  district:'Khammam',
  type:'Owner',
  status:'CLOSED',
  gmv:47000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'24-02-2026'
},
{
  name:'Teja',
  phone:'9011122233',
  state:'Andhra Pradesh',
  district:'Anantapur',
  type:'Builder',
  status:'PENDING',
  gmv:26000,
  createdBy:'sales_demo',
  orderId:'',
  createdAt:'25-02-2026'
},
{
  name:'Chandu',
  phone:'9011122244',
  state:'Telangana',
  district:'Medak',
  type:'Mason',
  status:'VALID',
  gmv:35000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'26-02-2026'
},
{
  name:'Ganesh',
  phone:'9011122255',
  state:'Karnataka',
  district:'Belgaum',
  type:'Owner',
  status:'CLOSED',
  gmv:58000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'27-02-2026'
},
{
  name:'Naveen',
  phone:'9011122266',
  state:'Kerala',
  district:'Calicut',
  type:'Contractor',
  status:'VALID',
   createdBy:'sales_demo',
  gmv:41000,
  orderId:'',
  createdAt:'28-02-2026'
},
{
  name:'Santosh',
  phone:'9011122277',
  state:'Tamil Nadu',
  district:'Salem',
  type:'Builder',
  status:'PENDING',
  gmv:18000,
  orderId:'',
  createdAt:'01-03-2026'
},
{
  name:'Karthik',
  phone:'9011122288',
  state:'Telangana',
  district:'Mahabubnagar',
  type:'Owner',
  status:'VALID',
  gmv:49500,
  createdBy:'sales_demo',
  orderId:'',
  createdAt:'02-03-2026'
},
{
  name:'Rohit',
  phone:'9011122299',
  state:'Andhra Pradesh',
  district:'Tirupati',
  type:'Mason',
  status:'CLOSED',
  gmv:53000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'03-03-2026'
},
{
  name:'Sandeep',
  phone:'9011122300',
  state:'Karnataka',
  district:'Davangere',
  type:'Contractor',
  status:'PENDING',
  gmv:21000,
  orderId:'',
  createdBy:'test_automation',
  createdAt:'04-03-2026'
},
{
  name:'Prakash',
  phone:'9011122311',
  state:'Kerala',
  district:'Thrissur',
  type:'Builder',
  status:'VALID',
  gmv:46000,
  createdBy:'bunny_test',
  orderId:'',
  createdAt:'05-03-2026'
},
{
  name:'Raghu',
  phone:'9011122322',
  state:'Tamil Nadu',
  district:'Erode',
  type:'Owner',
  status:'CLOSED',
  gmv:64000,
  orderId:'',
  createdBy:'bunny_test',
  createdAt:'06-03-2026'
}
  
];
    /* ================= PAGINATION ================= */

currentPage = 1;
pageSize = 10;
pageSizeOptions = [10,25,50];

  filteredData = [...this.leads];

  /* ================= OPEN TABLE ================= */

  openLeads(status:'PENDING'|'VALID'|'CLOSED'){
  this.viewMode = status;
  this.currentPage = 1;
}
  back(){
    this.viewMode = 'dashboard';
  }
   changePage(page:number){
  if(page < 1 || page > this.totalPages) return;
  this.currentPage = page;
}

changePageSize(size:number){
  this.pageSize = size;
  this.currentPage = 1;
}

  /* ================= COUNTS ================= */

  get pendingCount(){
    return this.leads.filter(l=>l.status==='PENDING').length;
  }

  get validCount(){
    return this.leads.filter(l=>l.status==='VALID').length;
  }

  get closedCount(){
    return this.leads.filter(l=>l.status==='CLOSED').length;
  }

  /* ================= TABLE DATA ================= */

  get tableData(){
  if(this.viewMode === 'dashboard'){
    return this.filteredData;
  }

  return this.filteredData.filter(
    lead => lead.status === this.viewMode
  );
}
    get totalRecords(){
  return this.tableData.length;
}

get totalPages(){
  return Math.ceil(this.totalRecords / this.pageSize);
}

get paginatedData(){

  const start =
    (this.currentPage - 1) * this.pageSize;

  return this.tableData.slice(
    start,
    start + this.pageSize
  );
}

  /* ================= SEARCH FUNCTION ================= */

  search(){

    this.filteredData = this.leads.filter(lead => {

      return (
        (!this.searchForm.phone ||
          lead.phone.includes(this.searchForm.phone)) &&

        (!this.searchForm.leadType ||
          lead.type === this.searchForm.leadType) &&

        (!this.searchForm.state ||
          lead.state === this.searchForm.state) &&

        (!this.searchForm.leadStatus ||
          lead.status === this.searchForm.leadStatus)
      );

    });

  }

}