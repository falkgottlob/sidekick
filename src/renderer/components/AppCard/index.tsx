import React from "react";
import { Icon, Tag } from "@uikit/components";
import AppIcon from "./AppIcon";

type AppCardStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "suspended"
  | "draft";

type AppCardProps = {
  id: string;
  name: string;
  description: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppCardStatus;
};

const StatusTag: React.FC<{ status: AppCardStatus }> = ({ status }) => {
  const tags = {
    pending: <Tag variant="primary" value="Pending" />,
    approved: <Tag variant="success" value="Approved" />,
    rejected: <Tag variant="danger" value="Rejected" />,
    suspended: <Tag variant="warning" value="Suspended" />,
    draft: <Tag variant="secondary" value="Draft" />
  };
  return tags[status];
};

export const AppCard: React.FC<AppCardProps> = ({
  name,
  description,
  icon = "default",
  iconNotify,
  version,
  status
}) => {
  return (
    <div className="app-card">
      {icon && (
        <div
          className={`app-card__icon ${iconNotify && "app-card__icon--notify"}`}
        >
          {icon === "default" ? (
            <AppIcon className="app-card__icon-image" />
          ) : (
            <img
              className="app-card__icon-image"
              src={icon}
              alt="App card icon"
            />
          )}
        </div>
      )}
      <div className="app-card__content">
        <div className="app-card__content-main">
          <div className="app-card__info">
            <h1 className="app-card__name">{name}</h1>
            <p className="app-card__desc">{description}</p>
          </div>
          <div className="app-card__action">
            {status === "draft" ? (
              <>
                <button className="app-card__action-btn">
                  <Icon icon="DEVTOOL" fill="neutral-800" />
                </button>
                <button className="app-card__action-btn">
                  <Icon icon="REFRESH" fill="neutral-800" />
                </button>
                <button className="app-card__action-btn">
                  <Icon icon="CLOSE" fill="neutral-800" />
                </button>
              </>
            ) : (
              <button className="app-card__action-btn">
                <Icon icon="KEBAB_MENU" fill="neutral-800" />
              </button>
            )}
          </div>
        </div>

        {(version || status) && (
          <div className="app-card__content-status">
            {version && <p className="app-card__version">Version {version}</p>}
            {status && <StatusTag status={status} />}
          </div>
        )}
      </div>
    </div>
  );
};
