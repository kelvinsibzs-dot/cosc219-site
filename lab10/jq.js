
/* COSC 219 Lab 10 - jQuery */

// C1: Load trails using jQuery
export function jqLoadTrails(url) {
  return $.getJSON(url)
    .then((data) => data?.trails ?? []);
}

// C1: Describe jQuery errors
export function jqDescribeError(xhr, status) {
  if (status === "parsererror") {
    return "The server sent something that was not JSON.";
  }

  if (xhr.status === 0) {
    return "Could not reach the server. Check your connection.";
  }

  return `Request failed: ${xhr.status} ${xhr.statusText}`;
}

// C2: Render trails into a jQuery list
export function jqRenderTrails(trails) {
  const list = $("#jq-list");

  list.empty();

  trails.forEach((trail) => {
    const item = $("<li>")
      .addClass("list-group-item");

    const name = $("<span>")
      .text(trail.name);

    const details = $("<span>")
      .text(
        ` — ${trail.km} km | ${trail.rating}`
      );

    item.append(name, details);
    list.append(item);
  });
}

// C3: Check whether a jQuery selector finds an element
export function jqExists(selector) {
  return $(selector).length > 0;
}
