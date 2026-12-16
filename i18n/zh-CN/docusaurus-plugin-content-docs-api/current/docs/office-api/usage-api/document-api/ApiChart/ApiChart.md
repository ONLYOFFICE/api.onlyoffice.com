# ApiChart

表示图表的类。

ApiChart 是 [ApiDrawing](../ApiDrawing/ApiDrawing.md) 的子类。

## 方法

下表列出了可用的方法。

| 方法 | 返回值 | 描述 |
| ------ | ------- | ----------- |
| [AddBreak](./Methods/AddBreak.md) | boolean | 在主文档的指定位置插入分隔符。 |
| [ApplyChartStyle](./Methods/ApplyChartStyle.md) | boolean | 通过样式 ID 为当前图表设置样式。 |
| [Copy](./Methods/Copy.md) | [ApiChart](../ApiChart/ApiChart.md) \| null | 创建当前图表的副本。 |
| [Delete](./Methods/Delete.md) | boolean | 删除当前图形对象。 |
| [Fill](./Methods/Fill.md) | boolean | 设置当前图形对象的填充格式属性。 |
| [GetAllSeries](./Methods/GetAllSeries.md) | [ApiChartSeries](../ApiChartSeries/ApiChartSeries.md)[] | 返回图表空间中的所有系列。 |
| [GetAllowOverlap](./Methods/GetAllowOverlap.md) | boolean | 返回是否允许绘图对象与其他绘图对象重叠。 |
| [GetChartType](./Methods/GetChartType.md) | [ChartTypeLegacy](../Enumeration/ChartTypeLegacy.md) | 使用旧版图表类型名称返回图表对象的类型。若要获取可用于创建图表的图表类型名称，请使用 GetType 方法。 |
| [GetClassType](./Methods/GetClassType.md) | "chart" | 返回 ApiChart 类的类型。 |
| [GetContent](./Methods/GetContent.md) | [ApiDocumentContent](../ApiDocumentContent/ApiDocumentContent.md) \| null \| undefined | 返回可以插入段落或文本块的绘图内部内容（如果存在）。 |
| [GetDescription](./Methods/GetDescription.md) | string \| null | 获取当前绘图对象的描述。 |
| [GetFill](./Methods/GetFill.md) | [ApiFill](../ApiFill/ApiFill.md) \| null | 从当前图形对象获取填充格式属性。 |
| [GetFlipH](./Methods/GetFlipH.md) | boolean \| null | 获取当前绘图的水平翻转状态。 |
| [GetFlipV](./Methods/GetFlipV.md) | boolean \| null | 获取当前绘图的垂直翻转状态。 |
| [GetHeight](./Methods/GetHeight.md) | [EMU](../Enumeration/EMU.md) | 返回当前绘图的高度。 |
| [GetLine](./Methods/GetLine.md) | [ApiStroke](../ApiStroke/ApiStroke.md) \| null | 从当前图形对象获取轮廓属性。 |
| [GetLockAspect](./Methods/GetLockAspect.md) | boolean | 返回绘图对象的纵横比是否已锁定。 |
| [GetLockValue](./Methods/GetLockValue.md) | boolean | 返回当前绘图的指定锁定类型的锁定值。 |
| [GetName](./Methods/GetName.md) | string | 返回当前绘图的名称。 |
| [GetNextChart](./Methods/GetNextChart.md) | [ApiChart](../ApiChart/ApiChart.md) \| null | 返回下一个内联图表（如果存在）。 |
| [GetNextDrawing](./Methods/GetNextDrawing.md) | [ApiDrawing](../ApiDrawing/ApiDrawing.md) \| null | 返回下一个内联绘图对象（如果存在）。 |
| [GetParentContentControl](./Methods/GetParentContentControl.md) | [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) \| null | 返回包含图形对象的父内容控件。 |
| [GetParentParagraph](./Methods/GetParentParagraph.md) | [ApiParagraph](../ApiParagraph/ApiParagraph.md) \| null | 返回包含图形对象的父段落。 |
| [GetParentTable](./Methods/GetParentTable.md) | [ApiTable](../ApiTable/ApiTable.md) \| null | 返回包含图形对象的父表格。 |
| [GetParentTableCell](./Methods/GetParentTableCell.md) | [ApiTableCell](../ApiTableCell/ApiTableCell.md) \| null | 返回包含图形对象的父表格单元格。 |
| [GetPrevChart](./Methods/GetPrevChart.md) | [ApiChart](../ApiChart/ApiChart.md) \| null | 返回上一个内联图表（如果存在）。 |
| [GetPrevDrawing](./Methods/GetPrevDrawing.md) | [ApiDrawing](../ApiDrawing/ApiDrawing.md) \| null | 返回上一个内联绘图对象（如果存在）。 |
| [GetRotation](./Methods/GetRotation.md) | number | 返回当前绘图对象的旋转角度。 |
| [GetSeries](./Methods/GetSeries.md) | [ApiChartSeries](../ApiChartSeries/ApiChartSeries.md) \| null \| undefined | 返回具有特定索引的系列。 |
| [GetShadow](./Methods/GetShadow.md) | [ApiShadow](../ApiShadow/ApiShadow.md) \| null | 返回当前图形对象的阴影。 |
| [GetTextRange](./Methods/GetTextRange.md) | [ApiRange](../ApiRange/ApiRange.md) \| null | 返回覆盖当前绘图对象全部文本的范围。如果绘图对象还没有文本主体，则会创建一个。 |
| [GetTitle](./Methods/GetTitle.md) | string \| null | 返回图表标题文本。 |
| [GetType](./Methods/GetType.md) | [ChartType](../Enumeration/ChartType.md) | 使用 [ChartType](../Enumeration/ChartType.md) 枚举中的图表类型名称返回图表对象的类型。 |
| [GetWidth](./Methods/GetWidth.md) | [EMU](../Enumeration/EMU.md) | 返回当前绘图的宽度。 |
| [HasTextContent](./Methods/HasTextContent.md) | boolean | 检查绘图对象是否具有关联的文本主体。 |
| [InsertInContentControl](./Methods/InsertInContentControl.md) | [ApiDrawing](../ApiDrawing/ApiDrawing.md) \| [ApiBlockLvlSdt](../ApiBlockLvlSdt/ApiBlockLvlSdt.md) | 用富文本内容控件包装图形对象。 |
| [InsertParagraph](./Methods/InsertParagraph.md) | [ApiParagraph](../ApiParagraph/ApiParagraph.md) \| [ApiDrawing](../ApiDrawing/ApiDrawing.md) | 在指定位置插入段落。 |
| [MoveCursorToEnd](./Methods/MoveCursorToEnd.md) | boolean | 将光标移动到当前绘图之后。要将光标移动到形状的文本中，请使用 GetDocContent 返回的内容的 MoveCursorToStart 或 MoveCursorToEnd 方法。 |
| [MoveCursorToStart](./Methods/MoveCursorToStart.md) | boolean | 将光标移动到当前绘图之前。要将光标移动到形状的文本中，请使用 GetDocContent 返回的内容的 MoveCursorToStart 或 MoveCursorToEnd 方法。 |
| [RemoveSeria](./Methods/RemoveSeria.md) | boolean | 从当前图表中删除指定的系列。 |
| [ScaleHeight](./Methods/ScaleHeight.md) | boolean | 使用指定的系数缩放图形的高度。 |
| [ScaleWidth](./Methods/ScaleWidth.md) | boolean | 使用指定的系数缩放图形的宽度。 |
| [Select](./Methods/Select.md) | boolean | 选择当前图形对象。 |
| [SetAllowOverlap](./Methods/SetAllowOverlap.md) | void | 设置是否允许绘图对象与其他绘图对象重叠。 |
| [SetAxisNumFormat](./Methods/SetAxisNumFormat.md) | boolean | 将指定的数字格式设置为坐标轴值。 |
| [SetCategoryName](./Methods/SetCategoryName.md) | boolean | 为指定的图表类别设置名称。 |
| [SetDataLabelsTextPr](./Methods/SetDataLabelsTextPr.md) | boolean | 为图表数据标签设置文本属性。 |
| [SetDataPointFill](./Methods/SetDataPointFill.md) | boolean | 设置指定图表系列中数据点的填充。 |
| [SetDataPointNumFormat](./Methods/SetDataPointNumFormat.md) | boolean | 将指定的数字格式设置为图表数据点。 |
| [SetDataPointOutLine](./Methods/SetDataPointOutLine.md) | boolean | 设置指定图表系列中数据点的轮廓。 |
| [SetDescription](./Methods/SetDescription.md) | boolean | 设置当前绘图对象的描述。 |
| [SetDistances](./Methods/SetDistances.md) | boolean | 指定将在当前绘图对象的边缘和任何后续文本之间保持的最小距离。 |
| [SetDrawingPrFromDrawing](./Methods/SetDrawingPrFromDrawing.md) | boolean | 将另一个绘图的属性设置到当前绘图。 |
| [SetFill](./Methods/SetFill.md) | boolean | 设置当前图形对象的填充格式属性。 |
| [SetFlipH](./Methods/SetFlipH.md) | boolean | 设置当前绘图的水平翻转。 |
| [SetFlipV](./Methods/SetFlipV.md) | boolean | 设置当前绘图的垂直翻转。 |
| [SetHorAlign](./Methods/SetHorAlign.md) | boolean | 指定浮动对象的水平对齐方式。 |
| [SetHorAxisLabelsFontSize](./Methods/SetHorAxisLabelsFontSize.md) | boolean | 指定横轴标签的字体大小。 |
| [SetHorAxisMajorTickMark](./Methods/SetHorAxisMajorTickMark.md) | boolean | 指定横轴的主刻度线。 |
| [SetHorAxisMinorTickMark](./Methods/SetHorAxisMinorTickMark.md) | boolean | 指定横轴的次刻度线。 |
| [SetHorAxisOrientation](./Methods/SetHorAxisOrientation.md) | boolean | 指定横轴的方向。 |
| [SetHorAxisTickLabelPosition](./Methods/SetHorAxisTickLabelPosition.md) | boolean | 指定横轴刻度标签的位置。 |
| [SetHorAxisTitle](./Methods/SetHorAxisTitle.md) | boolean | 指定图表横轴的标题。 |
| [SetHorFlip](./Methods/SetHorFlip.md) | boolean | 水平翻转当前绘图。 |
| [SetHorPosition](./Methods/SetHorPosition.md) | boolean | 设置浮动对象水平定位的绝对测量值。 |
| [SetLegendFill](./Methods/SetLegendFill.md) | boolean | 设置图表图例的填充。 |
| [SetLegendFontSize](./Methods/SetLegendFontSize.md) | boolean | 指定图例的字体大小。 |
| [SetLegendOutLine](./Methods/SetLegendOutLine.md) | boolean | 设置图表图例的轮廓。 |
| [SetLegendPos](./Methods/SetLegendPos.md) | boolean | 指定图表图例的位置。 |
| [SetLine](./Methods/SetLine.md) | boolean | 为当前图形对象设置轮廓属性。 |
| [SetLockAspect](./Methods/SetLockAspect.md) | boolean | 设置是否锁定绘图对象的纵横比。 |
| [SetLockValue](./Methods/SetLockValue.md) | boolean | 设置当前绘图的指定锁定类型的锁定值。 |
| [SetMajorHorizontalGridlines](./Methods/SetMajorHorizontalGridlines.md) | boolean | 指定主要水平网格线的视觉属性。 |
| [SetMajorVerticalGridlines](./Methods/SetMajorVerticalGridlines.md) | boolean | 指定主要垂直网格线的视觉属性。 |
| [SetMarkerFill](./Methods/SetMarkerFill.md) | boolean | 设置指定图表系列中标记的填充。 |
| [SetMarkerOutLine](./Methods/SetMarkerOutLine.md) | boolean | 设置指定图表系列中标记的轮廓。 |
| [SetMinorHorizontalGridlines](./Methods/SetMinorHorizontalGridlines.md) | boolean | 指定次要水平网格线的视觉属性。 |
| [SetMinorVerticalGridlines](./Methods/SetMinorVerticalGridlines.md) | boolean | 指定次要垂直网格线的视觉属性。 |
| [SetName](./Methods/SetName.md) | boolean | 设置当前绘图的名称。 |
| [SetOutLine](./Methods/SetOutLine.md) | boolean | 设置指定图形对象的轮廓属性。 |
| [SetPlotAreaFill](./Methods/SetPlotAreaFill.md) | boolean | 设置图表绘图区域的填充。 |
| [SetPlotAreaOutLine](./Methods/SetPlotAreaOutLine.md) | boolean | 设置图表绘图区域的轮廓。 |
| [SetPointDataLabelTextPr](./Methods/SetPointDataLabelTextPr.md) | boolean | 为图表数据点的数据标签设置文本属性。 |
| [SetRelativeHeight](./Methods/SetRelativeHeight.md) | boolean | 设置对象（图像、形状、图表）边界框的相对高度。 |
| [SetRelativeWidth](./Methods/SetRelativeWidth.md) | boolean | 设置对象（图像、形状、图表）边界框的相对宽度。 |
| [SetRotation](./Methods/SetRotation.md) | boolean | 设置当前绘图对象的旋转角度。 |
| [SetSeriaName](./Methods/SetSeriaName.md) | boolean | 为指定的图表系列设置名称。 |
| [SetSeriaNumFormat](./Methods/SetSeriaNumFormat.md) | boolean | 将指定的数字格式设置为图表系列。 |
| [SetSeriaValues](./Methods/SetSeriaValues.md) | boolean | 为指定的图表系列设置值。 |
| [SetSeriesFill](./Methods/SetSeriesFill.md) | boolean | 设置指定图表系列的填充。 |
| [SetSeriesOutLine](./Methods/SetSeriesOutLine.md) | boolean | 设置指定图表系列的轮廓。 |
| [SetShadow](./Methods/SetShadow.md) | boolean | 为当前图形对象设置阴影。 |
| [SetShowDataLabels](./Methods/SetShowDataLabels.md) | boolean | 指定为图表显示哪些图表数据标签。 |
| [SetShowDataTable](./Methods/SetShowDataTable.md) | boolean | 指定是否在图表下方显示数据表，并可选择同时显示图例项标示。 |
| [SetShowPointDataLabel](./Methods/SetShowPointDataLabel.md) | boolean | 指定数据标签的显示选项。 |
| [SetSize](./Methods/SetSize.md) | boolean | 设置对象（图像、形状、图表）边界框的大小。 |
| [SetTitle](./Methods/SetTitle.md) | boolean | 指定图表标题。 |
| [SetTitleFill](./Methods/SetTitleFill.md) | boolean | 设置图表标题的填充。 |
| [SetTitleOutLine](./Methods/SetTitleOutLine.md) | boolean | 设置图表标题的轮廓。 |
| [SetVerAlign](./Methods/SetVerAlign.md) | boolean | 指定浮动对象的垂直对齐方式。 |
| [SetVerAxisOrientation](./Methods/SetVerAxisOrientation.md) | boolean | 指定纵轴的方向。 |
| [SetVerAxisTitle](./Methods/SetVerAxisTitle.md) | boolean | 指定图表纵轴的标题。 |
| [SetVerPosition](./Methods/SetVerPosition.md) | boolean | 设置浮动对象垂直定位的绝对测量值。 |
| [SetVertAxisLabelsFontSize](./Methods/SetVertAxisLabelsFontSize.md) | boolean | 指定纵轴标签的字体大小。 |
| [SetVertAxisMajorTickMark](./Methods/SetVertAxisMajorTickMark.md) | boolean | 指定纵轴的主刻度线。 |
| [SetVertAxisMinorTickMark](./Methods/SetVertAxisMinorTickMark.md) | boolean | 指定纵轴的次刻度线。 |
| [SetVertAxisTickLabelPosition](./Methods/SetVertAxisTickLabelPosition.md) | boolean | 指定纵轴刻度标签的位置。 |
| [SetVertFlip](./Methods/SetVertFlip.md) | boolean | 垂直翻转当前绘图。 |
| [SetWrappingStyle](./Methods/SetWrappingStyle.md) | boolean | 设置当前对象（图像、形状、图表）的环绕类型。 |
| [SetXValues](./Methods/SetXValues.md) | boolean | 将 x 轴值设置为所有图表系列。 |
| [ToJSON](./Methods/ToJSON.md) | JSON | 将 ApiDrawing 对象转换为 JSON 对象。 |
| [Unselect](./Methods/Unselect.md) | boolean | 从选择中移除当前图形对象。 |
