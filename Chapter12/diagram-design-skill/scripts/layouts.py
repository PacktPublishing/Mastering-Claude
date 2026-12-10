"""
Grid utilities. Snap-to-20, column/row computation, bounding boxes.

Import:
    from layouts import snap, column_x, row_y, center_of, distribute_x, distribute_y
"""

from style import GRID, OUTER_MARGIN

def snap(v, grid=GRID):
    """Round a coordinate to the nearest grid line."""
    return round(v / grid) * grid

def column_x(index, col_w, gap, x0=OUTER_MARGIN):
    """x position for the Nth column (0-indexed) with width col_w and gap between."""
    return x0 + index * (col_w + gap)

def row_y(index, row_h, gap, y0=OUTER_MARGIN):
    """y position for the Nth row (0-indexed)."""
    return y0 + index * (row_h + gap)

def center_of(x, y, w, h):
    """Center point of a box."""
    return (x + w/2, y + h/2)

def distribute_x(n, total_width, item_w, x0=0):
    """Return list of x positions for n items evenly distributed across total_width."""
    if n == 1:
        return [x0 + (total_width - item_w) / 2]
    gap = (total_width - n * item_w) / (n - 1)
    return [snap(x0 + i * (item_w + gap)) for i in range(n)]

def distribute_y(n, total_height, item_h, y0=0):
    """Return list of y positions for n items evenly distributed across total_height."""
    if n == 1:
        return [y0 + (total_height - item_h) / 2]
    gap = (total_height - n * item_h) / (n - 1)
    return [snap(y0 + i * (item_h + gap)) for i in range(n)]

def bbox_of(elements):
    """Compute the bounding box of a list of element dicts."""
    if not elements:
        return None
    xs = [e["x"] for e in elements]
    ys = [e["y"] for e in elements]
    x2 = [e["x"] + e.get("width", 0) for e in elements]
    y2 = [e["y"] + e.get("height", 0) for e in elements]
    return (min(xs), min(ys), max(x2), max(y2))

def shift(elements, dx, dy):
    """Shift all elements by (dx, dy). Mutates in place."""
    for e in elements:
        e["x"] += dx
        e["y"] += dy
    return elements
