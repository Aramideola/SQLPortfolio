import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);

  // Dummy data for now
  useEffect(() => {
    setProjects([
      {
        _id: '1',
        ministryName: 'Ministry of Works',
        projectName: 'Construction of new road',
        consultant: 'Consulting Firm A',
        totalContractSum: 1000000,
        amountPaid: 200000,
        percentageOfWorkDone: 20,
        expectedCompletionDate: '2024-12-31',
      },
      {
        _id: '2',
        ministryName: 'Ministry of Health',
        projectName: 'Renovation of hospital',
        consultant: 'Consulting Firm B',
        totalContractSum: 500000,
        amountPaid: 100000,
        percentageOfWorkDone: 20,
        expectedCompletionDate: '2024-10-31',
      },
    ]);
  }, []);

  return (
    <div>
      <h1>Projects Dashboard</h1>
      <table className="table">
        <thead>
          <tr>
            <th>Ministry Name</th>
            <th>Project Name</th>
            <th>Consultant</th>
            <th>Total Contract Sum</th>
            <th>Amount Paid</th>
            <th>% Work Done</th>
            <th>Expected Completion Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project._id}>
              <td>{project.ministryName}</td>
              <td>{project.projectName}</td>
              <td>{project.consultant}</td>
              <td>{project.totalContractSum}</td>
              <td>{project.amountPaid}</td>
              <td>{project.percentageOfWorkDone}</td>
              <td>{new Date(project.expectedCompletionDate).toLocaleDateString()}</td>
              <td>
                <Link to={`/project/${project._id}`} className="btn btn-primary">
                  Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
