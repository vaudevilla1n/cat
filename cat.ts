const { argv, stdin, stdout } = require('node:process');
const { createReadStream } = require('node:fs');
const { Readable } = require('node:stream');

function cat_file(f: Readable) {
	f.on('readable', () => {
		let dat: string;
		while (null !== (dat = f.read()))
			stdout.write(dat);
	});
}

function open_file(filename: string): Readable | null {
	try {
		let f: Readable;
		
		if (filename == "-")
			f = stdin;
		else
			f = createReadStream(filename);

		f.on('error', (err) => { console.log(err.toString()) });

		return f;
	} catch(err) {
		console.log(err);
		return null;
	}
}

function main() {
	let args: string[] = argv.slice(2);

	if (args.length == 0) {
		cat_file(stdin);
	} else {
		args.forEach((file) => {
			let f = open_file(file);
			
			if (f != null)
				cat_file(f);
		});
	}
}

main()
