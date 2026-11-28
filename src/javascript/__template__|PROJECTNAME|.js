// TODO: we need to force-wrap an Init() method on the JS to control the Ubiquitous setup so that can be shifted out of the compiler into the lib,
//  and also need to capture any JS exceptions and call invoke_json(action:"js_exception")

// Read input from stdin
// const input = readInput();
// Call the function with the input
// const result = foo(input);
// Write the result to stdout
foo();
//writeOutput(result);

// The main function.
export function init() {}

function get_uuid_v7() {}

function start_span(parent_span_id) {
  parent_span_id = parent_span_id || null;
  var data = JSON.stringify({
    action: "start_span",
    payload: {
      parent_span_id: parent_span_id,
      span_id:
        "span_" +
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15),
      timestamp: new Date(),
    },
  });
  Ubiquitous.Functions.invoke_json(data);
}

function log(message) {
  var data = JSON.stringify({
    action: "log",
    payload: {
      message: message,
      timestamp: new Date(),
    },
  });
  Ubiquitous.Functions.invoke_json(data);
}

export function hello_world() {
  var data = JSON.stringify({
    action: "log",
    payload: {
      message: "This is the input string from the client JS!",
      timestamp: new Date(),
    },
  });
  // console.log("About to call invoke_json!");
  // console.log(Ubiquitous);
  // console.log(Ubiquitous.Functions);
  // console.log(Ubiquitous.Functions.invoke_json);
  Ubiquitous.Functions.invoke_json(data);
  // return { foo: input.n + 1, newBar: input.bar + "!" };
  return { foo: 1, newBar: "!" };
}
