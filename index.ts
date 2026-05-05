const N = 3;
const SIDES = 4;
const DIRS = [
	[0, -1],
	[1, 0],
	[0, 1],
	[-1, 0]
];

interface Tile {
	used: boolean;
	chars: string[];
}

const tiles: Tile[] = [
	{chars:["M", "c", "z", "Z"], used:false},
	{chars:["z", "m", "m", "c"], used:false},
	{chars:["Z", "T", "M", "M"], used:false},
	{chars:["m", "t", "T", "C"], used:false},

	{chars:["m", "C", "M", "Z"], used:false},
	{chars:["c", "t", "z", "t"], used:false},
	{chars:["c", "m", "T", "z"], used:false},
	{chars:["C", "t", "Z", "T"], used:false},
	{chars:["T", "C", "c", "z"], used:false}
];

interface Placement {
	tile: Tile;
	orientation: number;
}

type Board = (Placement | null)[][];

let board: Board = [
	[null, null, null],
	[null, null, null],
	[null, null, null]
];

function opposite(s: string) {
	if (s.toLowerCase() == s) {
		return s.toUpperCase();
	} else{
		return s.toLowerCase();
	}
}

function printRow(b: Board, row: number) {
	let r1 = "", r2 = "", r3 = "";
	for (let i=0; i<N; i++) {
		let p = b[i][row];
		let s = "?";
		if (p) {
			let tile = p.tile;
			let index = 0 + p.orientation;
			s = tile.chars[index % SIDES];
		}
		r1 += ` ${s} `;
	}
	for (let i=0; i<N; i++) {
		let p = b[i][row];
		let s = "? ?";
		if (p) {
			let tile = p.tile;
			let indexL = 3 + p.orientation;
			let indexR = 1 + p.orientation;
			s = `${tile.chars[indexL % SIDES]} ${tile.chars[indexR % SIDES]}`;
		}
		r2 += `${s}`;
	}
	for (let i=0; i<N; i++) {
		let p = b[i][row];
		let s = "?";
		if (p) {
			let tile = p.tile;
			let index = 2 + p.orientation;
			s = tile.chars[index % SIDES];
		}
		r3 += ` ${s} `;
	}
	console.log(r1);
	console.log(r2);
	console.log(r3);
}

function printBoard(b: Board) {
	for (let y=0; y<N; y++) {
		printRow(board, y);
	}
}

function fits(b: Board, x: number, y:number, tile:Tile, orientation:number) {
	for (let i=0;i<SIDES;i++) {
		let dir = DIRS[i];
		let xx = x + dir[0];
		let yy = y + dir[1];
		if (xx < 0 || yy < 0 || xx >= N || yy >= N) { continue; }

		let otile = board[xx][yy];
		if (!otile) { continue; }

		let s1 = tile.chars[(i + orientation) % SIDES];
		let s2 = otile.tile.chars[(i + otile.orientation + 2) % SIDES];
		if (s2 != opposite(s1)) { return false; }
	}

	return true;
}

function isFirstTileCanonical(b: Board) {
	let ok = false;
	let tile = tiles[0];
	b.forEach(col => {
		col.forEach(p => {
			if (p && p.tile == tile) {
				if (p.orientation == 0) { ok = true; }
			}
		})
	})
	return ok;
}

function goAt(b: Board, x: number, y:number) {
	tiles.forEach(tile => {
		if (tile.used) { return; }
		for (let i=0;i<SIDES;i++) {
			if (!fits(board, x, y, tile, i)) { continue; }
			b[x][y] = {
				tile,
				orientation: i
			};
			tile.used = true;

			let yy = y;
			let xx = x+1;
			if (xx >= N) {
				xx = 0;
				yy++;
			}

			if (xx == 0 && yy == N) {
				if (isFirstTileCanonical(board)) {
					console.log("got solution");
					printBoard(b);
					console.log("---");
				} else {
					console.log(".");

				}
			} else {
				goAt(b, xx, yy);
			}

			tile.used = false;
			b[x][y] = null;
		}
	})
}

function go() {
	goAt(board, 0, 0);
}

go();
