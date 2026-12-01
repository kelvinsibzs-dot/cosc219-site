
const $ = window.jQuery;

export function jqExists(selector) {
  return $(selector).length > 0;
}

export function jqRenderTrails(trails) {
  const list = $("#jq-list");

  list.empty();

  trails.forEach((trail) => {
    const item = $("<li>")
      .addClass("list-group-item")
      .text(
        `${trail.name} — ${trail.km} km | ${trail.rating}`
      );

    list.append(item);
  });
}

export function jqLoadTrails(url) {
  return $.ajax({
    url: url,
    method: "GET",
    dataType: "json"
  }).then((data) => {
    return data?.trails ?? [];
  });
}

export function jqDescribeError(xhr, textStatus) {
  if (xhr.status === 0) {
    return "Could not reach the server. Check your connection.";
  }

  if (textStatus === "parsererror") {
    return "The server sent something that was not JSON.";
  }

  return `Request failed: ${xhr.status} ${xhr.statusText}`;
}
