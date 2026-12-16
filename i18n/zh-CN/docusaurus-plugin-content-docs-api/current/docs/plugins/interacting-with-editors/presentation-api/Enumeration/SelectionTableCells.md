# SelectionTableCells

所选内容描述中的表格单元格。合并的单元格按其跨越的所有行和列计算。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| col | number | 所选表格区域第一列的编号，从 1 开始。 |
| cols | number | 所选表格列的数量。 |
| row | number | 所选表格区域第一行的编号，从 1 开始。 |
| rows | number | 所选表格行的数量。 |

## 示例

```javascript
let selectionTableCells = {
    "row": 2,
    "col": 1,
    "rows": 2,
    "cols": 2
}
```
