import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const ProjectDetails = () => {
  const [project, setProject] = useState(null);
  const { id } = useParams();

  // Dummy data for now
  useEffect(() => {
    setProject({
      _id: id,
      ministryName: 'Ministry of Works',
      projectName: 'Construction of new road',
      consultant: 'Consulting Firm A',
      contractSum: 1000000,
      variationContractSum: 0,
      totalContractSum: 1000000,
      amountPaid: 200000,
      dateOfAward: '2023-01-15',
      commencementDate: '2023-02-01',
      expectedCompletionDate: '2024-12-31',
      percentageOfDisbursement: 20,
      percentageOfWorkDone: 20,
      scopeOfWork: [
        { task: 'Site clearance', completed: true },
        { task: 'Earthworks', completed: false },
        { task: 'Asphalting', completed: false },
      ],
      weeklyUpdates: [
        {
          _id: '1',
          date: '2023-02-10',
          workDone: 'Site clearance completed.',
          picture: 'https://via.placeholder.com/150',
          percentageOfWorkDone: 10,
        },
      ],
    });
  }, [id]);

  if (!project) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{project.projectName}</h1>
      <div className="project-details">
        <div><strong>Ministry:</strong> {project.ministryName}</div>
        <div><strong>Consultant:</strong> {project.consultant}</div>
        <div><strong>Contract Sum:</strong> {project.contractSum}</div>
        <div><strong>Variation Sum:</strong> {project.variationContractSum}</div>
        <div><strong>Total Sum:</strong> {project.totalContractSum}</div>
        <div><strong>Amount Paid:</strong> {project.amountPaid}</div>
        <div><strong>Date of Award:</strong> {new Date(project.dateOfAward).toLocaleDateString()}</div>
        <div><strong>Commencement Date:</strong> {new Date(project.commencementDate).toLocaleDateString()}</div>
        <div><strong>Expected Completion:</strong> {new Date(project.expectedCompletionDate).toLocaleDateString()}</div>
        <div><strong>Disbursement:</strong> {project.percentageOfDisbursement}%</div>
        <div><strong>Work Done:</strong> {project.percentageOfWorkDone}%</div>
      </div>

      <div className="scope-of-work">
        <h2>Scope of Work</h2>
        <ul>
          {project.scopeOfWork.map((item, index) => (
            <li key={index}>
              <input type="checkbox" checked={item.completed} readOnly />
              {item.task}
            </li>
          ))}
        </ul>
      </div>

      <div className="weekly-updates">
        <h2>Weekly Updates</h2>
        {project.weeklyUpdates.map((update) => (
          <div key={update._id} className="update-card">
            <div><strong>Date:</strong> {new Date(update.date).toLocaleDateString()}</div>
            <div><strong>Work Done:</strong> {update.workDone}</div>
            <div><strong>% of Work Done:</strong> {update.percentageOfWorkDone}%</div>
            <img src={update.picture} alt="Work done" />
          </div>
        ))}
        <div className="update-form">
          <h3>Submit New Update</h3>
          <form>
            <div className="form-group">
              <label>Work Done</label>
              <textarea name="workDone" rows="5"></textarea>
            </div>
            <div className="form-group">
              <label>% of Work Done</label>
              <input type="number" name="percentageOfWorkDone" />
            </div>
            <div className="form-group">
              <label>Picture</label>
              <input type="file" name="picture" />
            </div>
            <input type="submit" value="Submit" className="btn btn-primary" />
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
