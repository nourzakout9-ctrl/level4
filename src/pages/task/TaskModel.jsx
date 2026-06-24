import ReactLoading from "react-loading";
import Model from "shared/Model";
import { useTranslation } from "react-i18next";

export default function TaskModel({
  closeModel,
  titleInput,
  detailsInput,
  addBTN,
  submitBTN,
  title,
  subTask,
  array,
  showLoading,
}) {
  const { t } = useTranslation();

  return (
    <Model closeModel={closeModel}>
      <div className="task-model">
        {/* Task title input */}
        <input
          onChange={titleInput}
          required
          placeholder={t("taskTitlePlaceholder")}
          type="text"
          value={title}
        />

        {/* Sub task */}
        <div className="sub-task">
          <input
            onChange={detailsInput}
            placeholder={t("subTaskPlaceholder")}
            type="text"
            value={subTask}
          />

          <button onClick={addBTN}>{t("add")}</button>
        </div>

        {/* list of subtasks */}
        {array.map((item) => (
          <li key={item}>{item}</li>
        ))}

        {/* submit button */}
        <button onClick={submitBTN}>
          {showLoading ? (
            <ReactLoading
              type={"spin"}
              color={"white"}
              height={20}
              width={20}
            />
          ) : (
            t("submit")
          )}
        </button>
      </div>
    </Model>
  );
}
