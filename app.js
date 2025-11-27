const data = `{
    "id": 1,
    "name": "Sanjib"
}`;

try {
	console.log(JSON.parse(data));
} catch (e) {
	console.log('Parse failed:', e.message);
}

//JSON is just text.
const jsonString = `{"id": 1, "ok": true}`;
console.log('Plain string', jsonString);

//Send/Store JSON object somewhere, we convert our it to object.
const stringToObject = JSON.parse(jsonString);
console.log('Converted', stringToObject);

//JS objects are runtime structures.
const dataObj = {
	id: 1,
	ok: true,
};

//JS object
const jsonText = JSON.stringify(dataObj); //JSON string
console.log('Type of jsonText is:', typeof jsonText, jsonText);

console.log('Type of dataObj is:', typeof dataObj, dataObj);

//Valid JSON covering the four primitives, plus an object.
const primitivesJSON = `{
    "string": "hello",
    "number": 123.45,
    "boolean": true,
    "null": null,
    "object": {"key": "value"}
}`;

console.log(JSON.parse(primitivesJSON));

//Invalid examples that will throw error if you uncomment:
//JSON.parse('{unquoted: 1}'); //keys must be double quoted
//JSON.parse("{'single': 'quotes'}"); //single quotes are invalid

//Common API shape: array of objects with nested values.
const peopleJSON = `[
    {"id": 1, "name": "Ava", "skills": ["JS", "CSS"]},
    {"id": 2, "name": "Lima", "skills": ["HTML"], "meta" :{
        "active": true
    }}
]`;

const people = JSON.parse(peopleJSON);
console.log(people[1].skills);

const skillCounts = people.map((p) => ({
	name: p.name,
	count: p.skills.length,
}));
console.table(skillCounts);

//Stringify: Object => text
const product = {
	id: 10,
	name: 'Tea',
	price: 199,
	info: { inStock: true },
	tags: ['drink', 'organic'],
};

//Compact JSON string(good for network)
const compact = JSON.stringify(product);
console.log('Compact JSON text:', compact);

//Pretty JSON string (easier to read / debug)
const pretty = JSON.stringify(product, null, 1); //2 = spaces for indentation
console.log('Pretty JSON text:\n' + pretty);

//Gotcha: circular references cause stringify to fail
const cyclic = { name: 'loop' };
cyclic.self = cyclic; //self referencing

try {
	JSON.stringify(cyclic);
} catch (e) {
	console.log('Circular error:', e.message);
}

//Safe stringify for debugging circular structures
function safeStringify(value, space = 2) {
	const seen = new WeakSet();

	return JSON.stringify(
		value,
		(key, val) => {
			if (typeof val === 'object' && val !== null) {
				if (seen.has(val)) return '[Circular]';
				seen.add(val);
			}

			return val;
		},
		space,
	);
}

console.log('Safe stringify', safeStringify(cyclic));

//Replacer => remove sensitive fields before sending/llogging
const user = {
	id: 1,
	email: 'puja@example.com',
	password: 'MyPassword@123',
	apiToken: 'API-TOKEN-abc123',
	role: 'admin',
};

//Only these keys will be removed from the JSON output
const secrets = new Set(['password', 'apiToken']);

const cloneText = JSON.stringify(
	user,
	(key, value) => (secrets.has(key) ? undefined : value),
	2, //pretty print
);

console.log('Original object still has password:', user.password);
console.log('Clean JSON text(no password and no api-token):\n' + cloneText);

//Reviver => turn ISO date strings into real Date objects during parse
const incomingText = `{
"id" : 99, "createdAt": "2025-10-03T07:00:00.000Z", "name": "Order #99"}`;

const dataJSON = JSON.parse(incomingText, (key, value) => {
	//if it's string that parses as a valid date, returns a Date.
	if (typeof value === 'string' && !isNaN(Date.parse(value))) {
		return new Date(value);
	}

	return value;
});

console.log('createAt is Date:', dataJSON.createdAt instanceof Date);
console.log('Year', dataJSON.createdAt.getFullYear());
