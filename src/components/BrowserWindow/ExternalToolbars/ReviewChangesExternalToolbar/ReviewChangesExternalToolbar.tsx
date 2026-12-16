import { OnlyofficeEditor } from "@site/src/components/BrowserWindow";
import styles from "./styles.module.css";

const ReviewChangesExternalToolbar: React.FC = () => {
  return (
    <>
      <div className={styles["demo-section"]}>
        <div className={styles["demo-layout"]}>
          <div className={styles["editor-column"]}>
            <OnlyofficeEditor
              fileType={"docx"}
              code={""}
              height="100%"
              templateUrl="https://static.onlyoffice.com/assets/docs/samples/review.docx"
              config={{ editorConfig: { customization: { compactToolbar: true } } }}
              externalScript={{
                beforeDocumentReady: `
                  let outline = [];
                  let activeId = null;
                `,
                onDocumentReady: `
                  connector.callCommand(() => {
                    const paragraph = Api.GetDocument().GetElement(0);
                    paragraph.AddComment("Please check the wording of this paragraph.", "John Smith");
                  }, () => {
                    connector.attachEvent("onReviewOutlineUpdate", (updates) => {
                      updates.forEach((update) => {
                        if (update["Type"] === "Clear") {
                          outline = [];
                        } else if (update["Type"] === "Add") {
                          outline.splice(update["Index"], 0, { id: update["ElementId"], items: update["Items"] });
                        } else if (update["Type"] === "Remove") {
                          outline.splice(update["Index"], 1);
                        } else if (update["Type"] === "Change") {
                          const element = outline.find((el) => el.id === update["ElementId"]);
                          if (element) element.items = update["Items"];
                        }
                      });
                      renderOutline();
                    });
                  });
                `,
                otherFunctional: `
                  const changeLabels = {
                    TextAdd: "Inserted",
                    TextRem: "Deleted",
                    ParaAdd: "Paragraph inserted",
                    ParaRem: "Paragraph deleted",
                    TextPr: "Text formatted",
                    ParaPr: "Paragraph formatted",
                    TablePr: "Table formatted",
                    RowsAdd: "Rows inserted",
                    RowsRem: "Rows deleted",
                    TableRowPr: "Row formatted",
                    Unknown: "Changed"
                  };

                  const formatDate = (time) => {
                    if (!time) return "";
                    return new Date(parseInt(time, 10)).toLocaleDateString(undefined, { month: "numeric", day: "numeric", year: "numeric" });
                  };

                  const createButton = (text, onClick) => {
                    const btn = document.createElement("button");
                    btn.className = "${styles.btn}";
                    btn.textContent = text;
                    btn.addEventListener("click", (e) => {
                      e.stopPropagation();
                      onClick();
                    });
                    return btn;
                  };

                  const createCard = (item) => {
                    const isComment = item["Type"] === "Comment";
                    const data = isComment ? item["Data"] : item;
                    const card = document.createElement("div");
                    card.className = "${styles.card}" + (item["Id"] === activeId ? " ${styles["card-active"]}" : "");
                    card.addEventListener("click", () => {
                      activeId = item["Id"];
                      if (isComment) {
                        connector.executeMethod("MoveToComment", [item["Id"], true]);
                      } else {
                        connector.executeMethod("MoveToReviewChange", [item["Id"], true]);
                      }
                      renderOutline();
                    });

                    const header = document.createElement("div");
                    header.className = "${styles["card-header"]}";
                    const type = document.createElement("span");
                    type.className = "${styles["card-type"]}" + " " + (isComment ? "${styles["type-comment"]}" : "${styles["type-change"]}");
                    type.textContent = isComment ? (data["Solved"] ? "Resolved comment" : "Comment") : (changeLabels[item["Type"]] || "Changed");
                    header.appendChild(type);
                    const author = document.createElement("span");
                    author.className = "${styles["card-name"]}";
                    author.textContent = data["UserName"] || "";
                    header.appendChild(author);
                    const date = document.createElement("span");
                    date.className = "${styles["card-date"]}";
                    date.textContent = formatDate(isComment ? data["Time"] : item["Date"]);
                    header.appendChild(date);
                    card.appendChild(header);

                    const text = isComment ? data["Text"] : item["Value"];
                    if (text) {
                      const message = document.createElement("div");
                      message.className = "${styles["card-message"]}";
                      message.textContent = text;
                      card.appendChild(message);
                    }

                    const actions = document.createElement("div");
                    actions.className = "${styles["card-actions"]}";
                    if (isComment) {
                      if (!data["Solved"]) {
                        actions.appendChild(createButton("Resolve", () => {
                          connector.executeMethod("ResolveComments", [[item["Id"]]]);
                        }));
                      }
                    } else {
                      actions.appendChild(createButton("\\u2713 Accept", () => {
                        connector.executeMethod("AcceptReviewChange", [item["Id"]]);
                      }));
                      actions.appendChild(createButton("\\u2718 Reject", () => {
                        connector.executeMethod("RejectReviewChange", [item["Id"]]);
                      }));
                    }
                    if (actions.childElementCount > 0) card.appendChild(actions);
                    return card;
                  };

                  const renderOutline = () => {
                    const list = document.getElementById("reviewList");
                    const countEl = document.getElementById("reviewCount");
                    const emptyEl = document.getElementById("emptyReview");
                    const items = outline.flatMap((element) => element.items);

                    list.innerHTML = "";
                    countEl.textContent = items.length;
                    emptyEl.style.display = items.length === 0 ? "block" : "none";
                    items.forEach((item) => list.appendChild(createCard(item)));
                  };
                `,
              }}
            />
          </div>
          <div className={styles["review-panel"]}>
            <div className={styles["panel-header"]}>
              <span className={styles["panel-title"]}>REVIEW (<span id="reviewCount">0</span>)</span>
            </div>
            <div id="reviewList" className={styles["review-list"]} />
            <div id="emptyReview" className={styles["empty-state"]} style={{ display: "none" }}>
              There are no review changes or comments in the document.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReviewChangesExternalToolbar;
