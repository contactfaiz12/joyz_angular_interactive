import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  objectKeys = Object.keys;

  treeInput: string = JSON.stringify({
    'a': ['b', 'c'],
    'b': ['d', 'e'],
    'c': ['f', 'g'],
    'e': ['h', 'i'],
    'f': ['j', 'k']
  }, null, 2);

  root: string = 'a';
  tree: Record<string, string[]> = {};

  ngOnInit() {
    this.updateTree();
  }

  updateTree() {
    try {
      this.tree = JSON.parse(this.treeInput);
    } catch (e) {
      console.error('Invalid JSON tree input', e);
      this.tree = {};
    }
  }

  getChildren(node: string): string[] {
    return this.tree[node] || [];
  }
}
