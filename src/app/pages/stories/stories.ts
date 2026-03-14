import { Component } from '@angular/core';

@Component({
  selector: 'app-stories',
  imports: [],
  templateUrl: './stories.html',
  styleUrl: './stories.css',
})
export class Stories {
    stories = [
    {
      title: 'One Piece',
      author: 'Eiichiro Oda',
      year: '1997',
      genre: 'Phiêu lưu, Hành động, Fantasy',
      views: 100000,
      image: "https://anime.aircms.xyz/storage/images/dao-hai-tac/d61250d0c1670917fd783a1b48cbb29c17725408371772540837.webp"
    },
    {
      title: 'Naruto',
      author: 'Kishimoto',
      year: '1999',
      genre: 'Hành động, Ninja, Phiêu lưu',
      views: 90000,
      image: "https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg"
    },
    {
      title: 'Doraemon',
      author: 'Fujiko F Fujio',
      year: '1969',
      genre: 'Hài hước, Khoa học viễn tưởng',
      views: 70000,
      image: "https://cdn2.tuoitre.vn/thumb_w/1200/471584752817336320/2026/3/4/edit-doraemon-1772604130985783714808-24-0-652-1200-crop-1772604152586422615188.jpeg"
    },
    {
      title: 'Fairy Tail',
      author: 'Hiro Mashima',
      year: '2006',
      genre: 'Phiêu lưu, Phép thuật, Hành động',
      views: 800000,
      image: "https://image.api.playstation.com/vulcan/img/rnd/202007/1305/oNkLAxLkFuLVcaJ6XpaNkkNb.png"
    },
  ];
  handleClick(title: string) {
    alert(`Hello from Stories component! You clicked on "${title}"`);
  }
}
