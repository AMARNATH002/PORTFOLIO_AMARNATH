import { useState } from "react";
import PageWrapper from "../PageWrapper";
import projects from "../data/projects.json";

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState(null);

  const toggleExpanded = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return '#28a745';
      case 'inprogress':
        return '#ffc107';
      case 'planned':
        return '#6c757d';
      default:
        return '#6c757d';
    }
  };

  return (
    <PageWrapper>
      <header className="header">
        <h2>MY PROJECTS</h2>
      </header>

      <section className="content">
        <div className="projects-table-container">
          <table className="projects-table">
            <thead>
              <tr>
                <th>Projects</th>
                <th>Description</th>
                <th>Technologies</th>
                <th>Status</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <>
                  <tr 
                    key={project.id} 
                    className="project-row"
                    onClick={() => toggleExpanded(project.id)}
                  >
                    <td className="project-number">
                      <span className="expand-icon">
                        {expandedProject === project.id ? '▼' : '▶'}
                      </span>
                      {index + 1}
                    </td>
                    <td className="project-name">{project.name}</td>
                    <td className="project-technologies">
                      {project.technologies.join(', ')}
                    </td>
                    <td className="project-status">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(project.status) }}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="project-actions">
                      <div className="action-buttons">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button className="view-btn demo-btn">VISIT WEBSITE</button>
                          </a>
                        )}
                        {project.repo && (
                          <a
                            href={project.repo} 
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button className="view-btn repo-btn">Visit My Git</button>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                  
                  {expandedProject === project.id && (
                    <tr className="expanded-row">
                      <td colSpan="5">
                        <div className="project-details">
                          <div className="detail-section">
                            <h4>Project Overview</h4>
                            <p>{project.fullDesc}</p>
                          </div>
                          
                          <div className="detail-section">
                            <h4>Key Features</h4>
                            <ul className="features-list">
                              {project.features.map((feature, idx) => (
                                <li key={idx}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="detail-section">
                            <h4>Technologies Used</h4>
                            <div className="tech-stack">
                              {project.technologies.map((tech, idx) => (
                                <span key={idx} className="tech-badge">{tech}</span>
                              ))}
                            </div>
                          </div>
                          
                          {(project.repo || project.demo) && (
                            <div className="detail-section">
                              <h4>Links</h4>
                              <div className="project-links">
                                {project.repo && (
                                  <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link"
                                  >
                                    <button className="link-btn repo-btn">
                                      📁 Repository
                                    </button>
                                  </a>
                                )}
                                {project.demo && (
                                  <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link"
                                  >
                                    <button className="link-btn demo-btn">
                                      VISIT WEBSITE
                                    </button>
                                  </a>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageWrapper>
  );
}