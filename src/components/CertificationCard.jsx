import React from "react";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink, ShieldCheck } from "lucide-react";

const CertificationCard = ({ data }) => {
  return (
    <motion.div
      className="modern-cert-card"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="cert-icon-badge">
          <Award size={20} className="text-cyan" />
        </div>
        {data.code && <span className="cert-code-pill">{data.code}</span>}
      </div>

      <h3 className="cert-title">{data.title}</h3>
      <p className="cert-issuer">{data.issuer}</p>

      {data.summary && <p className="cert-summary">{data.summary}</p>}

      <div className="cert-footer mt-auto pt-3">
        <div className="flex flex-col gap-0.5">
          <span className="cert-date">
            <Calendar size={13} className="text-cyan shrink-0" />
            <span>Issued {data.date}</span>
          </span>
          {data.validity && (
            <span className="text-xs text-slate-400 pl-5">{data.validity}</span>
          )}
        </div>

        {data.credentialUrl ? (
          <a
            href={data.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-verify-link shrink-0"
            aria-label={`Verify ${data.title} credential`}
          >
            <span>Verify</span>
            <ExternalLink size={13} />
          </a>
        ) : (
          <span className="cert-verified-tag shrink-0">
            <ShieldCheck size={13} />
            <span>Certified</span>
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default CertificationCard;
